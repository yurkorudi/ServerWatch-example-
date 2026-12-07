import { BRAND } from '../../config/brand';
import type { ContentDocument } from '../content.types';

export const docsUk: ContentDocument = {
  eyebrow: 'Documentation',
  title: `Документація ${BRAND.name}`,
  intro:
    'Короткий посібник: як підключити сервер, задеплоїти проєкт з GitHub і налаштувати сповіщення. Усі кроки виконуються з кабінету без ручного налаштування DevOps.',
  updatedAt: '7 грудня 2026',
  sections: [
    {
      id: 'quick-start',
      title: 'Швидкий старт',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            'Зареєструйтеся — ви отримаєте 30 днів тарифу Free Monitoring без прив’язки картки.',
            'Підключіть власний сервер або придбайте VPS у вбудованому маркетплейсі.',
            'Прив’яжіть Telegram, щоб отримувати сповіщення.',
            'Для автодеплою оберіть тариф Starter або вище та підключіть GitHub.',
          ],
        },
      ],
    },
    {
      id: 'connect-server',
      title: 'Підключення сервера',
      blocks: [
        {
          kind: 'paragraph',
          text: `Моніторинг працює через легкий агент ${BRAND.name}. Він надсилає метрики CPU, RAM, диска та мережі по HTTPS і не відкриває вхідних портів.`,
        },
        {
          kind: 'list',
          items: [
            'Підтримувані ОС: Ubuntu 22.04 / 24.04 LTS, Debian 12.',
            'Потрібен доступ sudo та вихідне з’єднання на порт 443.',
            'Агент використовує менше 30 МБ пам’яті.',
          ],
        },
        {
          kind: 'paragraph',
          text: 'У розділі My Servers натисніть Add Server і скопіюйте персональний токен. Потім на сервері завантажте скрипт, перегляньте його та запустіть:',
        },
        {
          kind: 'code',
          code: 'curl -fsSL https://agent.serverwatch.io/install.sh -o install.sh\nless install.sh\nsudo SW_TOKEN=<ваш_токен> bash install.sh',
        },
        {
          kind: 'note',
          text: 'Токен агента — це секрет. Не публікуйте його в репозиторіях і чатах. Якщо токен міг потрапити до сторонніх, перевипустіть його в налаштуваннях сервера.',
        },
      ],
    },
    {
      id: 'deploy',
      title: 'Деплой з GitHub',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            'Projects → New Project → Connect GitHub.',
            'Оберіть репозиторій і гілку (зазвичай main).',
            'Перевірте автоматично визначені команду збірки та вихідну папку.',
            'Додайте змінні середовища та натисніть Deploy.',
          ],
        },
        {
          kind: 'paragraph',
          text: 'Після першого деплою кожен push у вибрану гілку запускає нову збірку. Процес має 6 етапів: аналіз репозиторію, підготовка середовища, встановлення залежностей, збірка, запуск і публікація.',
        },
        {
          kind: 'list',
          items: [
            'Next.js — npm run build, запуск next start.',
            'React / Vite — npm run build, статична папка dist.',
            'Node.js / Express — npm install, запуск npm start.',
            'Python / Django — pip install -r requirements.txt, запуск через gunicorn.',
            'Static HTML / CSS / JS — без збірки, публікується корінь репозиторію.',
          ],
        },
        {
          kind: 'note',
          text: 'На тарифах Developer і Team для кожного Pull Request створюється окремий preview-деплой, а будь-яку попередню версію можна повернути в один клік.',
        },
      ],
    },
    {
      id: 'env-vars',
      title: 'Змінні середовища',
      blocks: [
        {
          kind: 'paragraph',
          text: 'Змінні додаються в налаштуваннях проєкту. Позначайте як «секрет» ключі API, паролі БД і токени: такі значення зберігаються зашифрованими, приховуються в інтерфейсі та не виводяться в логи.',
        },
        { kind: 'paragraph', text: 'Зміни змінних застосовуються після наступного деплою (Redeploy).' },
      ],
    },
    {
      id: 'domains',
      title: 'Домени та SSL',
      blocks: [
        { kind: 'paragraph', text: 'Кожен проєкт отримує адресу вигляду project-name.sw.app.' },
        {
          kind: 'list',
          ordered: true,
          items: [
            'Відкрийте проєкт → Domains → Add Domain.',
            'У DNS вашого домену створіть CNAME-запис на адресу проєкту *.sw.app.',
            'Після перевірки DNS сертифікат SSL випускається автоматично.',
          ],
        },
      ],
    },
    {
      id: 'notifications',
      title: 'Сповіщення в Telegram',
      blocks: [
        {
          kind: 'paragraph',
          text: `Telegram прив’язується одразу після реєстрації (крок можна пропустити й зробити пізніше з кабінету):`,
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            `Відкрийте ${BRAND.telegramBotHandle} і натисніть Start — інакше бот не зможе вам написати.`,
            'На сайті введіть свій нікнейм у Telegram (без «@»).',
            'Бот надішле 4-значний PIN. Введіть його на сайті — PIN дійсний 10 хвилин, 5 спроб.',
          ],
        },
        { kind: 'paragraph', text: 'Після цього можна також входити кнопкою «Увійти через Telegram». Бот повідомить, коли:' },
        {
          kind: 'list',
          items: [
            'Сервер недоступний понад 2 хвилини.',
            'Навантаження CPU вище 85% протягом 5 хвилин.',
            'На диску залишилося менше 10% місця.',
            'Деплой завершився успішно або з помилкою.',
          ],
        },
        { kind: 'paragraph', text: 'На платних тарифах пороги можна змінити для кожного сервера окремо.' },
      ],
    },
    {
      id: 'billing',
      title: 'Тарифи та оплата',
      blocks: [
        {
          kind: 'paragraph',
          text: 'Підписка оплачується карткою через LiqPay щомісяця або раз на рік. Скасувати автопродовження можна в розділі Billing — доступ зберігається до кінця оплаченого періоду. Оренда VPS оплачується окремо.',
        },
      ],
    },
    {
      id: 'support',
      title: 'Підтримка',
      blocks: [
        {
          kind: 'list',
          items: [
            `Telegram: ${BRAND.telegramBotHandle}.`,
            `Email: ${BRAND.supportEmail}.`,
            'Швидкі відповіді — в чаті асистента на сайті.',
          ],
        },
      ],
    },
  ],
};
