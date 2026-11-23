/**
 * Single source of truth for every URL in the app.
 * Never hard-code a path string in a component — import it from here.
 */
export const PATHS = {
  home: '/',
  dashboard: '/dashboard',
  docs: '/docs',
  terms: '/terms',
  privacy: '/privacy',
} as const;

export type AppPath = (typeof PATHS)[keyof typeof PATHS];

/** Anchor ids of the landing page sections (used by the navbar and `/#hash` links). */
export const LANDING_SECTIONS = {
  features: 'features',
  technologies: 'technologies',
  workflow: 'workflow',
  pricing: 'pricing',
  faq: 'faq',
} as const;

export type LandingSection = (typeof LANDING_SECTIONS)[keyof typeof LANDING_SECTIONS];

export const EXTERNAL_LINKS = {
  telegramBot: 'https://t.me/ServerWatchBot',
} as const;
