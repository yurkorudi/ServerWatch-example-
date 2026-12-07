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
    title: 'Все необхідне для контролю інфраструктури',
    description: `${BRAND.name} позбавляє потреби налаштовувати Nginx, SSL-сертифікати, systemd та писати складні CI/CD-пайплайни.`,
    items: {
      monitoring: {
        title: 'Моніторинг серверів',
        text: 'Навантаження CPU, RAM, диска та мережі з графіками за 1 годину, 24 години та 7 днів.',
      },
      deploy: {
        title: 'Автоматичний деплой',
        text: 'Надійний 6-кроковий конвеєр: аналіз коду, ізольоване оточення, залежності, збірка, запуск і миттєвий публічний URL.',
      },
      github: {
        title: 'Інтеграція з GitHub',
        text: 'Вхід через GitHub OAuth, автоматичний аналіз репозиторію та новий деплой на кожен push у вибрану гілку.',
      },
      vps: {
        title: 'Керування VPS',
        text: 'Купівля сервера DigitalOcean в один клік прямо в маркетплейсі, з передвстановленим агентом та Ubuntu 24.04.',
      },
      alerts: {
        title: 'Сповіщення в Telegram',
        text: 'Пікові навантаження та падіння серверів — у вашому Telegram за лічені секунди через офіційного бота.',
      },
      analytics: {
        title: 'Аналітика інфраструктури',
        text: 'Історія навантажень, build- і runtime-логи та централізоване керування змінними середовища.',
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
