import { PATHS, type AppPath } from '../routes/paths';

export interface KnowledgeLink {
  readonly label: string;
  readonly to: AppPath;
  readonly hash?: string;
}

export interface KnowledgeEntry {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
  /**
   * Lower-case word stems. A user word that *starts with* a stem counts as a hit,
   * so "тариф" matches "тарифи", "тарифів", "тарифом".
   */
  readonly keywords: readonly string[];
  readonly link?: KnowledgeLink;
  /** Show in the landing page FAQ block. */
  readonly showInFaq?: boolean;
}

/**
 * Single source of answers for the FAQ section and the chat assistant.
 * Edit text here — both places update automatically.
 */
export const KNOWLEDGE_BASE: readonly KnowledgeEntry[] = [
  {
    id: 'what-is',
    question: 'Що таке ServerWatch і чим він відрізняється від звичайних панелей?',
    answer:
      'ServerWatch — DevOps SaaS-платформа для розробників, фрилансерів і Vibe coders. На відміну від громіздких cPanel чи складного Kubernetes, вона поєднує моніторинг інфраструктури (CPU, RAM, Uptime) та автоматичний деплой з GitHub за кілька кліків.',
    keywords: ['serverwatch', 'що таке', 'платформ', 'панел', 'cpanel', 'відрізня', 'навіщо'],
    showInFaq: true,
  },
  {
    id: 'trial',
    question: 'Як працює 30-денний безкоштовний період?',
    answer:
      'Після реєстрації ви 30 днів безкоштовно користуєтесь тарифом Free Monitoring: до 3 серверів, метрики та сповіщення в Telegram. Картка для тріалу не потрібна. Для автодеплою з GitHub перейдіть на Starter, Developer або Team.',
    keywords: ['тріал', 'тріаль', 'trial', 'безкошт', 'free', 'пробн', '30 днів'],
    link: { label: 'Порівняти тарифи', to: PATHS.home, hash: 'pricing' },
    showInFaq: true,
  },
  {
    id: 'plans',
    question: 'Які є тарифи і скільки вони коштують?',
    answer:
      'Free Monitoring — $0 на 30 днів, Starter — $9/міс, Developer — $20/міс, Team — $49/міс. При оплаті за рік ви платите за 10 місяців замість 12. Оплата проходить через LiqPay.',
    keywords: ['тариф', 'план', 'цін', 'вартіст', 'скільки', 'коштує', 'price', 'pricing', 'starter', 'developer', 'team', 'річн'],
    link: { label: 'Перейти до тарифів', to: PATHS.home, hash: 'pricing' },
  },
  {
    id: 'payment',
    question: 'Як оплатити підписку та чи можна повернути кошти?',
    answer:
      'Підписка оплачується карткою через LiqPay; дані картки обробляє LiqPay, ми їх не зберігаємо. Скасувати автопродовження можна будь-коли в розділі Billing. Умови повернення коштів описані в публічній оферті.',
    keywords: ['оплат', 'liqpay', 'картк', 'платіж', 'поверн', 'refund', 'скасув', 'рахунок', 'billing'],
    link: { label: 'Публічна оферта', to: PATHS.terms, hash: 'refunds' },
  },
  {
    id: 'vps',
    question: 'Як оплачується оренда серверів (VPS)?',
    answer:
      'Оренда VPS у DigitalOcean оплачується окремо від підписки, відповідно до обраної конфігурації (від $4/міс). Придбаний сервер автоматично з’являється у кабінеті з уже встановленим агентом.',
    keywords: ['vps', 'digitalocean', 'оренд', 'droplet', 'залізо', 'купити сервер'],
    showInFaq: true,
  },
  {
    id: 'frameworks',
    question: 'Які технології та фреймворки підтримуються для деплою?',
    answer:
      'Next.js, React / Vite, Node.js / Express, Python / Django та статичні HTML / CSS / JS сайти. Система сама аналізує репозиторій і підбирає команду збірки.',
    keywords: ['технолог', 'фреймворк', 'framework', 'next', 'react', 'vite', 'node', 'express', 'python', 'django', 'стек', 'підтрим', 'мова'],
    link: { label: 'Документація з деплою', to: PATHS.docs, hash: 'deploy' },
    showInFaq: true,
  },
  {
    id: 'deploy',
    question: 'Як задеплоїти проєкт з GitHub?',
    answer:
      'Підключіть GitHub у кабінеті, оберіть репозиторій і гілку, перевірте команду збірки та змінні середовища й натисніть Deploy. Далі кожен push у гілку запускає новий деплой автоматично.',
    keywords: ['деплой', 'deploy', 'задеплою', 'github', 'гітхаб', 'репозитор', 'гілк', 'push', 'публікув', 'викласти'],
    link: { label: 'Покрокова інструкція', to: PATHS.docs, hash: 'deploy' },
  },
  {
    id: 'connect-server',
    question: 'Як підключити свій сервер?',
    answer:
      'У розділі My Servers натисніть Add Server — ви отримаєте команду для встановлення агента. Виконайте її на сервері (Ubuntu 22.04/24.04 або Debian 12), і він з’явиться в кабінеті протягом хвилини.',
    keywords: ['підключ', 'агент', 'agent', 'встанов', 'install', 'додати сервер', 'ssh', 'ubuntu', 'debian'],
    link: { label: 'Як підключити сервер', to: PATHS.docs, hash: 'connect-server' },
  },
  {
    id: 'telegram',
    question: 'Як працюють сповіщення через Telegram?',
    answer:
      'Прив’яжіть акаунт до бота @ServerWatchBot у налаштуваннях. Бот повідомить, якщо CPU перевищить поріг, закінчується місце на диску, сервер перейшов в офлайн або завершився деплой.',
    keywords: ['телеграм', 'telegram', 'сповіщ', 'алерт', 'alert', 'бот', 'notification', 'повідомл'],
    link: { label: 'Налаштування сповіщень', to: PATHS.docs, hash: 'notifications' },
    showInFaq: true,
  },
  {
    id: 'domains',
    question: 'Чи можна підключити власний домен?',
    answer:
      'Так. Кожен проєкт отримує адресу *.sw.app, а на Starter і вище можна додати власний домен: створіть CNAME-запис, і SSL-сертифікат випуститься автоматично.',
    keywords: ['домен', 'domain', 'dns', 'cname', 'ssl', 'https', 'сертифікат', 'адрес'],
    link: { label: 'Домени в документації', to: PATHS.docs, hash: 'domains' },
  },
  {
    id: 'security',
    question: 'Як захищені мої дані та секрети?',
    answer:
      'Змінні середовища з позначкою «секрет» зберігаються зашифрованими і не потрапляють у логи збірки. Для входу доступна двофакторна автентифікація (TOTP).',
    keywords: ['безпек', 'секрет', 'захищ', 'шифру', 'env', 'змінн', '2fa', 'totp', 'пароль', 'дані'],
    link: { label: 'Політика конфіденційності', to: PATHS.privacy },
  },
  {
    id: 'team',
    question: 'Чи можна працювати командою?',
    answer:
      'Так, на тарифі Team можна запросити до 10 учасників, призначити їм ролі та переглядати журнал дій.',
    keywords: ['команд', 'учасник', 'колег', 'team', 'роль', 'доступ', 'запрос'],
    link: { label: 'Тариф Team', to: PATHS.home, hash: 'pricing' },
  },
  {
    id: 'support',
    question: 'Як зв’язатися з підтримкою?',
    answer:
      'Напишіть нам у Telegram-бот @ServerWatchBot або на support@serverwatch.io. Клієнти тарифу Team отримують пріоритетну відповідь.',
    keywords: ['підтримк', 'support', 'зв’яз', 'звяз', 'контакт', 'допомог', 'email', 'пошт', 'людин', 'оператор'],
    link: { label: 'Документація', to: PATHS.docs, hash: 'support' },
  },
];

export const FAQ_ENTRIES: readonly KnowledgeEntry[] = KNOWLEDGE_BASE.filter((entry) => entry.showInFaq);
