# Telegram у SerVision: вхід і прив'язка акаунта

Документ для бекенду та бота. Описує два різні сценарії:

1. **Вхід через Telegram** (Telegram Login Widget на `/login`).
2. **Прив'язка Telegram до акаунта** через 4-значний PIN (`/link-telegram`, другий крок реєстрації).

Фронтенд для обох сценаріїв уже готовий. Він працює через інтерфейси
`AuthApi.signInWithTelegram` (`src/features/auth/auth.types.ts`) і `TelegramLinkApi`
(`src/features/telegram-link/telegramLink.types.ts`). Зараз за ними стоять демо-реалізації
з `src/mocks`. Щоб підключити справжній сервер, достатньо замінити експорт у
`src/features/*/api/index.ts`.

---

## 1. Вхід через Telegram Login Widget

### Підготовка (один раз)

1. У [@BotFather](https://t.me/BotFather) виконати `/setdomain` і вказати домен сайту.
   Без цього віджет показує «Bot domain invalid». На `localhost` він не працює, і це нормально.
2. Тримати `BOT_TOKEN` **тільки на сервері**. На фронтенд він не потрапляє ніколи.

### Потік

```mermaid
sequenceDiagram
    actor U as Користувач
    participant S as Сайт (/login)
    participant T as Telegram
    participant B as Бекенд SerVision

    U->>S: натискає «Log in with Telegram»
    S->>T: віджет відкриває вікно Telegram
    U->>T: підтверджує вхід
    T-->>S: onauth(user): id, first_name, username, photo_url, auth_date, hash
    S->>B: POST /api/auth/telegram (усе тіло як є)
    B->>B: перевірка hash і auth_date
    alt підпис валідний
        B->>B: знайти користувача за telegram_id або створити нового
        B-->>S: 200 + Set-Cookie: session (httpOnly, Secure, SameSite=Lax)
        S->>S: redirect на ?next= або /account
    else невалідний / прострочений
        B-->>S: 401 { code: "telegram_auth_failed" }
        S->>U: «Не вдалося увійти через Telegram»
    end
```

### Перевірка підпису на сервері (обов'язково)

Дані від віджета приходять із браузера, тому підробити їх може будь-хто. Довіряти можна тільки
після такої перевірки:

1. Взяти всі поля, **крім `hash`**.
2. Відсортувати за ключем і склеїти у рядок `key=value`, розділяючи `\n`:
   ```
   auth_date=1733580000
   first_name=Pavlo
   id=123456789
   username=pavlo_dev
   ```
3. `secret_key = SHA256(BOT_TOKEN)`. Увага: це сирий SHA-256, а **не** HMAC.
4. `expected = HMAC_SHA256(key = secret_key, message = data_check_string)` у hex.
5. Порівняти `expected` і `hash` **за сталий час** (`crypto.timingSafeEqual`, `hmac.compare_digest`).
6. Перевірити свіжість: `now - auth_date < 24 год` (краще 1 год). Так старий перехоплений пакет
   не вдасться використати повторно.

Приклад (Node.js):

```ts
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

const MAX_AGE_SEC = 60 * 60;

export function verifyTelegramAuth(data: Record<string, string>, botToken: string): boolean {
  const { hash, ...fields } = data;
  if (!hash) return false;

  const checkString = Object.keys(fields)
    .sort()
    .map((key) => `${key}=${fields[key]}`)
    .join('\n');

  const secretKey = createHash('sha256').update(botToken).digest();
  const expected = createHmac('sha256', secretKey).update(checkString).digest('hex');

  const isFresh = Date.now() / 1000 - Number(fields.auth_date) < MAX_AGE_SEC;
  return (
    isFresh &&
    expected.length === hash.length &&
    timingSafeEqual(Buffer.from(expected), Buffer.from(hash))
  );
}
```

### Після перевірки

- Шукати користувача за `telegram_id` (поле `id`), **не** за `username`: username можна змінити
  або передати іншій людині.
- Якщо користувача немає, створити акаунт без email і пароля. Email можна попросити пізніше.
- Сесію видавати в cookie `httpOnly; Secure; SameSite=Lax`. Не в localStorage і не в тілі відповіді.
- `photo_url` і `first_name` показувати лише як текст, без вставки в HTML.

### Контракт

```
POST /api/auth/telegram
Body: TelegramAuthData (як прийшло від віджета)
200 → { user: User }  + Set-Cookie
401 → { code: "telegram_auth_failed" }
```

---

## 2. Прив'язка Telegram через PIN (крок 2 реєстрації)

Це не вхід, а підтвердження, що Telegram-акаунт належить користувачу, який **уже увійшов**
на сайт. Після прив'язки бот надсилає йому сповіщення про сервери.

### Важливе обмеження Telegram

Бот **не може першим написати** людині, яка ніколи не натискала в ньому Start. Тому:

- бот на `/start` зберігає пару `username → chat_id` (і `telegram_id`);
- якщо для введеного username немає `chat_id`, сервер повертає `start_bot_first` із
  діплінком `https://t.me/<bot>?start=link`. Сайт показує кнопку «Відкрити бота».

### Потік

```mermaid
sequenceDiagram
    actor U as Користувач (вже увійшов)
    participant S as Сайт (/link-telegram)
    participant B as Бекенд
    participant Bot as Telegram-бот

    U->>S: вводить нікнейм @pavlo_dev
    S->>B: POST /api/telegram/link/request { username }
    alt бот ще не знає цього користувача
        B-->>S: { status: "start_bot_first", startLink }
        S->>U: «Відкрийте бота і натисніть Start»
    else chat_id відомий
        B->>B: згенерувати PIN, зберегти hash(PIN), TTL 10 хв, 5 спроб
        B->>Bot: sendMessage(chat_id, "Ваш PIN: 4821")
        B-->>S: { status: "sent", expiresInSec: 600, resendInSec: 60 }
        U->>S: вводить 4821
        S->>B: POST /api/telegram/link/verify { username, pin }
        alt PIN правильний
            B->>B: user.telegram_id = …, видалити PIN
            B-->>S: { ok: true, telegramUsername }
        else неправильний
            B-->>S: { ok: false, error: "invalid_pin", attemptsLeft }
        end
    end
```

### Правила безпеки

| Що | Значення | Навіщо |
|---|---|---|
| Генерація PIN | `crypto.randomInt(0, 10000)`, з нулями попереду | `Math.random` передбачуваний |
| Зберігання | лише hash PIN-коду, прив'язаний до `user_id` сесії | PIN не має сенсу для чужого акаунта |
| Час життя | 10 хвилин | |
| Спроби | 5, потім `too_many_attempts` і новий PIN | 4 цифри = 10 000 варіантів, без ліміту їх легко перебрати |
| Повторне надсилання | не частіше ніж раз на 60 с, до 5 разів на годину | захист від спаму через бота |
| Порівняння | за сталий час | |
| Повідомлення бота | «Ваш PIN для SerVision: 4821. Якщо ви його не запитували — проігноруйте.» | користувач розуміє, звідки код |

Сайт уже обробляє всі відповіді: `invalid_pin` (з кількістю спроб), `expired`,
`too_many_attempts`, `start_bot_first`, а також таймер повторного надсилання.

### Контракт

```
POST /api/telegram/link/request    (потрібна сесія)
Body: { username: string }          // без "@"
200 → { status: "sent", expiresInSec, resendInSec }
    | { status: "start_bot_first", startLink }
429 → занадто часто

POST /api/telegram/link/verify     (потрібна сесія)
Body: { username: string, pin: string }
200 → { ok: true, telegramUsername }
    | { ok: false, error: "invalid_pin", attemptsLeft }
    | { ok: false, error: "expired" | "too_many_attempts" }
```

> Демо-реалізація (`src/mocks/mockTelegramLinkApi.ts`) повертає PIN у полі `debugPin`, і сайт
> показує його на сторінці. Справжній сервер **ніколи** не повертає PIN у відповіді.
