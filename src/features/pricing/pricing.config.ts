import type { FeatureGroup, Plan } from './pricing.types';

/** Yearly billing = pay for 10 months, get 12. */
export const YEARLY_PAID_MONTHS = 10;

export const PLANS: readonly Plan[] = [
  {
    id: 'free',
    name: 'Free Monitoring',
    audience: 'Тріальний період',
    description: 'Спробуйте моніторинг власних серверів без оплати.',
    monthlyPriceUsd: 0,
    trialDays: 30,
    highlights: [
      'До 3 серверів',
      'Метрики CPU, RAM, Disk, Network',
      'Сповіщення в Telegram',
      'Історія метрик за 24 години',
    ],
    ctaLabel: 'Почати Free 30 днів',
  },
  {
    id: 'starter',
    name: 'Starter',
    audience: 'Для пет-проєктів',
    description: 'Перші автодеплої з GitHub для невеликих проєктів.',
    monthlyPriceUsd: 9,
    highlights: [
      'До 5 серверів',
      '3 проєкти з автодеплоєм',
      '1 власний домен із SSL',
      'Історія метрик за 7 днів',
    ],
    ctaLabel: 'Обрати Starter',
  },
  {
    id: 'developer',
    name: 'Developer',
    audience: 'Для розробників та Vibe Coders',
    description: 'Повноцінний автоматизований деплой та управління проєктами.',
    monthlyPriceUsd: 20,
    highlights: [
      'До 15 серверів',
      'Необмежено проєктів',
      'Preview-деплої для Pull Request',
      'Rollback в один клік',
      'Build і runtime логи за 30 днів',
    ],
    ctaLabel: 'Активувати Developer',
    isFeatured: true,
  },
  {
    id: 'team',
    name: 'Team',
    audience: 'Для студій та команд',
    description: 'Спільна робота над інфраструктурою з розмежуванням доступу.',
    monthlyPriceUsd: 49,
    highlights: [
      'Необмежено серверів',
      'До 10 учасників команди',
      'Ролі доступу та журнал дій',
      'Логи за 90 днів',
      'Пріоритетна підтримка',
    ],
    ctaLabel: 'Обрати Team',
  },
];

export const FEATURE_GROUPS: readonly FeatureGroup[] = [
  {
    title: 'Моніторинг',
    rows: [
      { label: 'Сервери', values: { free: '3', starter: '5', developer: '15', team: 'Без обмежень' } },
      { label: 'Інтервал перевірки', values: { free: '60 с', starter: '30 с', developer: '15 с', team: '10 с' } },
      { label: 'Історія метрик', values: { free: '24 год', starter: '7 днів', developer: '30 днів', team: '90 днів' } },
      { label: 'Telegram-сповіщення', values: { free: true, starter: true, developer: true, team: true } },
      { label: 'Власні пороги алертів', values: { free: false, starter: true, developer: true, team: true } },
    ],
  },
  {
    title: 'Деплой',
    rows: [
      { label: 'Проєкти з автодеплоєм', values: { free: false, starter: '3', developer: 'Без обмежень', team: 'Без обмежень' } },
      { label: 'Preview-деплої для PR', values: { free: false, starter: false, developer: true, team: true } },
      { label: 'Rollback в один клік', values: { free: false, starter: false, developer: true, team: true } },
      { label: 'Зберігання логів', values: { free: false, starter: '7 днів', developer: '30 днів', team: '90 днів' } },
    ],
  },
  {
    title: 'Домени',
    rows: [
      { label: 'Піддомен *.sw.app', values: { free: false, starter: true, developer: true, team: true } },
      { label: 'Власні домени + SSL', values: { free: false, starter: '1', developer: 'Без обмежень', team: 'Без обмежень' } },
    ],
  },
  {
    title: 'Команда та підтримка',
    rows: [
      { label: 'Учасники', values: { free: '1', starter: '1', developer: '1', team: '10' } },
      { label: 'Ролі доступу та журнал дій', values: { free: false, starter: false, developer: false, team: true } },
      { label: 'Підтримка', values: { free: 'Документація', starter: 'Email', developer: 'Email', team: 'Пріоритетна' } },
    ],
  },
];

export const PRICING_FOOTNOTE =
  '* Оренда хмарних VPS оплачується окремо відповідно до тарифів постачальника інфраструктури (DigitalOcean). Оплата підписки — через LiqPay.';
