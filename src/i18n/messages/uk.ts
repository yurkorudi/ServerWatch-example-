import { BRAND } from '../../config/brand';
import type {
  FeatureGroupId,
  FeatureRowId,
  PlanCopy,
  PlanId,
  SupportLevel,
} from '../../features/pricing/pricing.types';
import { plural } from '../plural';
import type { Messages } from './en';

const plans: Record<PlanId, PlanCopy> = {
  free: {
    name: 'Free Monitoring',
    audience: 'Тріальний період',
    description: 'Спробуйте моніторинг власних серверів без оплати.',
    highlights: ['До 3 серверів', 'Метрики CPU, RAM, Disk, Network', 'Сповіщення в Telegram', 'Історія метрик за 24 години'],
    cta: 'Почати Free 30 днів',
  },
  starter: {
    name: 'Starter',
    audience: 'Для пет-проєктів',
    description: 'Перші автодеплої з GitHub для невеликих проєктів.',
    highlights: ['До 5 серверів', 'Автопідняття серверів, що впали', '3 проєкти з автодеплоєм', '1 власний домен із SSL'],
    cta: 'Обрати Starter',
  },
  developer: {
    name: 'Developer',
    audience: 'Для розробників та vibe coders',
    description: 'Повноцінний автоматизований деплой та управління проєктами.',
    highlights: ['До 15 серверів', 'Необмежено проєктів', 'Preview-деплої для Pull Request', 'Rollback в один клік', 'Build і runtime логи за 30 днів'],
    cta: 'Активувати Developer',
  },
  team: {
    name: 'Team',
    audience: 'Для студій та команд',
    description: 'Спільна робота над інфраструктурою з розмежуванням доступу.',
    highlights: ['Необмежено серверів', 'До 10 учасників команди', 'Ролі доступу та журнал дій', 'Логи за 90 днів', 'Пріоритетна підтримка'],
    cta: 'Обрати Team',
  },
};

const featureGroups: Record<FeatureGroupId, string> = {
  monitoring: 'Моніторинг',
  deploy: 'Деплой',
  domains: 'Домени',
  team: 'Команда та підтримка',
};

const featureRows: Record<FeatureRowId, string> = {
  servers: 'Сервери',
  checkInterval: 'Інтервал перевірки',
  metricsHistory: 'Історія метрик',
  telegramAlerts: 'Telegram-сповіщення',
  autoRecovery: 'Автоматичне підняття сервера',
  customThresholds: 'Власні пороги алертів',
  autoDeployProjects: 'Проєкти з автодеплоєм',
  previewDeploys: 'Preview-деплої для PR',
  rollback: 'Rollback в один клік',
  logRetention: 'Зберігання логів',
  subdomain: 'Безкоштовний піддомен *.sw.app',
  customDomains: 'Власні домени + SSL',
  members: 'Учасники',
  rolesAudit: 'Ролі доступу та журнал дій',
  support: 'Підтримка',
};

const supportLevels: Record<SupportLevel, string> = { docs: 'Документація', email: 'Email', priority: 'Пріоритетна' };

/** Ukrainian. Typed as `Messages`: every key from `en.ts` must be translated. */
export const uk: Messages = {
  nav: {
    features: 'Можливості',
    technologies: 'Технології',
    workflow: 'Як це працює',
    pricing: 'Тарифи',
    faq: 'FAQ',
    docs: 'Документація',
    dashboard: 'Перейти в дашборд',
    language: 'Мова',
  },

  footer: {
    rights: 'Всі права захищено.',
    docs: 'Документація',
    privacy: 'Політика конфіденційності',
    terms: 'Публічна оферта',
    telegramBot: 'Telegram-бот',
  },

  hero: {
    badge: 'Платформа керування серверами та автоматичного CI/CD',
    titleStart: 'Керуйте серверами.',
    titleAccent: 'Деплойте проєкти.',
    titleEnd: 'Все під контролем.',
    subtitle:
      'Контролюйте власні сервери, відстежуйте навантаження у реальному часі та публікуйте вебпроєкти з GitHub без складного DevOps.',
    primaryCta: 'Почати безкоштовно',
    secondaryCta: 'Переглянути тарифи',
    trustPoints: ['30 днів безкоштовного моніторингу', 'Telegram-бот зі сповіщеннями', 'Автопідняття серверів', 'VPS від DigitalOcean'],
  },

  features: {
    eyebrow: 'Основні можливості',
    title: 'Все, щоб інфраструктура була під контролем',
    description: `${BRAND.name} стежить за серверами, піднімає їх, коли вони падають, і викладає ваш код з GitHub — без налаштування Nginx, systemd чи CI/CD-пайплайнів.`,
    items: {
      monitoring: {
        title: 'Моніторинг у реальному часі',
        text: 'CPU, RAM, диск і мережевий трафік кожного сервера з графіками за годину, 24 години та 7 днів.',
        points: ['Статуси online / warning / offline', 'Пошук за IP та регіоном'],
      },
      autoRecovery: {
        title: 'Автопідняття серверів',
        text: `Коли сервер чи сервіс падає, ${BRAND.name} сам піднімає його і повідомляє, що сталося.`,
        points: ['Перезапуск впалих сервісів', 'Кожне «врятування» видно в кабінеті'],
      },
      agent: {
        title: 'Підключення однією командою',
        text: 'Майстер Add Server видає одну SSH-команду з персональним токеном, яка встановлює легкий агент.',
        points: ['Миттєва перевірка з’єднання', 'Без відкриття вхідних портів'],
      },
      deploy: {
        title: 'Деплой з GitHub',
        text: 'Оберіть репозиторій і гілку — стек визначиться автоматично, а проєкт запрацює за публічною адресою *.sw.app.',
        points: ['Next.js, Vite, Express, Django, static', '6 етапів, автодеплой на push'],
      },
      projects: {
        title: 'Керування проєктами',
        text: 'Змінні середовища з зашифрованими та замаскованими секретами, build- і runtime-логи з пошуком та дії в один клік.',
        points: ['Deploy, redeploy, restart, stop', 'Зрозумілі попередження для непідтримуваних репо'],
      },
      history: {
        title: 'Історія деплоїв',
        text: 'Єдиний журнал усіх збірок по всіх проєктах: статус, тривалість, тригер і повний вивід.',
        points: ['Фільтр Success / In progress / Failed', 'Повні логи збірки'],
      },
      alerts: {
        title: 'Сповіщення в Telegram',
        text: `${BRAND.telegramBotHandle} повідомляє про падіння, пікові навантаження та результати деплою за лічені секунди. Усі сповіщення також зберігаються в центрі сповіщень.`,
        points: ['Сервери, деплой, безпека, оплата', 'Прив’язка бота через 4-значний PIN'],
      },
      vps: {
        title: 'Маркетплейс VPS',
        text: 'Орендуйте сервер DigitalOcean, не виходячи з сайту: з Ubuntu 24.04 та агентом, він одразу з’явиться в My Servers.',
        points: ['Standard, CPU- та Memory-optimized', 'FRA1, AMS3, LON1, WAW1, NYC1, SGP1'],
      },
      security: {
        title: 'Безпека та доступ',
        text: 'Вхід через email, Telegram або Google, двофакторний захист TOTP та API-токени для вашого CI/CD.',
        points: ['2FA через Google Authenticator', 'API-токени для інтеграцій'],
      },
    },
  },

  technologies: {
    eyebrow: 'Фреймворки та середовища',
    title: 'Підтримувані технології',
    description: `${BRAND.name} розпізнає стек вашого репозиторію та самостійно налаштовує збірку.`,
    configuredFor: (stack: string) => `Автоматична конфігурація для ${stack}`,
    detected: 'Zero-config detected',
  },

  workflow: {
    eyebrow: '4 простих кроки',
    title: `Як працює ${BRAND.name}`,
    description: 'Від підключення першого сервера до робочого онлайн-проєкту всього за кілька хвилин.',
    steps: [
      { title: 'Підключіть сервер', text: 'Виконайте одну легку команду через SSH або оберіть готовий VPS у маркетплейсі.' },
      { title: 'Стежте за інфраструктурою', text: 'Отримуйте метрики CPU, пам’яті та сповіщення про перевантаження в Telegram.' },
      { title: 'Підключіть репозиторій', text: 'Увійдіть через GitHub і оберіть репозиторій та гілку для релізу.' },
      { title: 'Задеплойте проєкт', text: `${BRAND.name} збирає проєкт, налаштовує безпеку та видає публічний live URL.` },
    ],
  },

  pricing: {
    eyebrow: 'Прозорі тарифи',
    title: 'Тариф під будь-який масштаб',
    description: 'Почніть безкоштовно на 30 днів і переходьте на платний план, коли потрібен автодеплой, домени чи команда.',
    periodLabel: 'Період оплати',
    periods: { monthly: 'Щомісяця', yearly: 'Щороку' },
    perMonth: '/ місяць',
    trialSuffix: (days: number) => `/ перші ${days} ${plural('uk', days, { one: 'день', few: 'дні', many: 'днів', other: 'дня' })}`,
    billedYearly: (amount: string) => `${amount} раз на рік`,
    featuredBadge: 'Найпопулярніший',
    compareShow: 'Порівняти всі можливості',
    compareHide: 'Сховати порівняння',
    featuresColumn: 'Можливості',
    yes: 'Так',
    no: 'Ні',
    plans,
    groups: featureGroups,
    rows: featureRows,
    support: supportLevels,
    footnote: '* Оренда хмарних VPS оплачується окремо за тарифами постачальника інфраструктури (DigitalOcean). Оплата підписки — через LiqPay.',
    units: {
      unlimited: 'Без обмежень',
      seconds: (n: number) => `${n} с`,
      hours: (n: number) => `${n} год`,
      days: (n: number) => `${n} ${plural('uk', n, { one: 'день', few: 'дні', many: 'днів', other: 'дня' })}`,
    },
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Поширені запитання',
    askAssistant: 'Не знайшли відповідь? Запитайте асистента в правому нижньому куті.',
  },

  assistant: {
    title: `Асистент ${BRAND.name}`,
    subtitle: 'Відповідає за документацією',
    open: 'Відкрити чат з асистентом',
    close: 'Закрити чат',
    placeholder: 'Ваше питання…',
    send: 'Надіслати',
    typing: 'Асистент друкує',
    welcome: `Привіт! Я відповім на питання про ${BRAND.name}: тарифи, деплой, сервери, сповіщення. Оберіть питання нижче або напишіть своє.`,
    greeting: `Привіт! Я асистент ${BRAND.name}. Запитайте про тарифи, деплой з GitHub, підключення сервера чи сповіщення в Telegram.`,
    fallback: `Не знайшов точної відповіді. Перегляньте документацію або напишіть у підтримку: ${BRAND.telegramBotHandle} чи ${BRAND.supportEmail}.`,
    learnMore: 'Детальніше',
    fallbackLink: 'Відкрити документацію',
    error: 'Не вдалося отримати відповідь. Спробуйте ще раз трохи пізніше.',
  },

  content: {
    tableOfContents: 'Зміст',
    updated: 'Оновлено',
  },

  pageTitles: {
    docs: 'Документація',
    terms: 'Публічна оферта',
    privacy: 'Політика конфіденційності',
    notFound: 'Сторінку не знайдено',
  },

  notFound: {
    title: 'Сторінку не знайдено',
    text: 'Можливо, посилання застаріло або містить помилку.',
    home: 'На головну',
  },
};
