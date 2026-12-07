# SerVision — сайт

Публічний сайт SerVision: лендинг, тарифи, документація, юридичні сторінки, реєстрація,
особистий кабінет і чат-асистент. **Дашборд керування серверами тут не живе**: він працює
на сервері продукту, а кнопки «Go to Dashboard» ведуть туди (`VITE_DASHBOARD_URL`).

Мови: англійська (за замовчуванням) та українська.

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # перевірка типів
npm run build    # production-збірка в dist/
```

Змінні середовища описані в `.env.example`:

| Змінна | Для чого |
|---|---|
| `VITE_DASHBOARD_URL` | адреса дашборду на сервері продукту |
| `VITE_DONATE_URL` | посилання «Купити нам каву» в кабінеті (поки не задано, кнопка неактивна) |

## Сторінки

| Шлях | Що це |
|---|---|
| `/` | лендинг: hero з matrix-фоном, можливості, технології, як це працює, тарифи, FAQ, команда |
| `/docs` | документація для користувачів |
| `/terms`, `/privacy` | публічна оферта та політика конфіденційності |
| `/login`, `/register` | вхід і реєстрація (email + пароль, Telegram Login Widget) |
| `/reset-password` | скидання пароля за email |
| `/link-telegram` | крок 2 реєстрації: нікнейм → 4-значний PIN від бота |
| `/account` | особистий кабінет: сервери, «врятування», тариф, безкоштовний апгрейд, донат |
| будь-що інше | сторінка 404 |

## Структура

```
src/
  config/        бренд (назва, бот, пошта), команда, соцмережі
  routes/        усі шляхи (paths.ts) і маршрути
  i18n/          мови: messages/en.ts — еталон, uk.ts — переклад
  content/       довгі тексти двома мовами: docs, terms, privacy, база знань асистента
  features/      функціональні блоки: landing, pricing, faq, assistant, auth, account, telegram-link
  pages/         сторінки (збирають блоки з features)
  components/    спільні UI-компоненти
  mocks/         демо-реалізації API, поки немає бекенду (див. src/mocks/README.md)
  lib/, hooks/   дрібні утиліти
docs/
  telegram-login.md   логіка входу через Telegram і прив'язки по PIN (для бекенду/бота)
```

## Як змінити…

- **Назву продукту, бота, email підтримки**: `src/config/brand.ts`.
- **Логотип**: замінити `src/assets/brand/logo-mark.svg` і `public/favicon.svg`.
  Зараз там тимчасовий знак; його треба замінити логотипом із Telegram-бота.
- **Будь-який текст на сайті**: `src/i18n/messages/en.ts` і `uk.ts`. Якщо в `uk.ts`
  бракує ключа, який є в `en.ts`, проєкт не збереться.
- **Документацію, оферту, політику**: `src/content/<назва>/en.ts` і `uk.ts`.
- **Відповіді асистента та FAQ**: `src/content/knowledge-base/` (FAQ і чат беруть тексти звідти).
- **Тарифи**: ціни та таблиця можливостей у `src/features/pricing/pricing.config.ts`,
  тексти в словниках.
- **Команду та соцмережі**: `src/config/team.ts`, `src/config/social.ts`.

## Бекенд

Сайт звертається до сервера лише через три інтерфейси: `AuthApi`, `TelegramLinkApi` і
`AccountApi`. Поки бекенду немає, за ними стоять демо-реалізації з `src/mocks`: пароль
не перевіряється, PIN показується на сторінці. Щоб підключити справжній сервер, треба
написати реалізації тих самих інтерфейсів і замінити експорт у `src/features/*/api/index.ts`.

Вимоги до серверної частини Telegram-входу і прив'язки описані в
[`docs/telegram-login.md`](docs/telegram-login.md).

## Стек

React 19, TypeScript, Vite, Tailwind CSS v4, React Router, lucide-react.
