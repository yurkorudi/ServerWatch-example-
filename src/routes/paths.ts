/**
 * Single source of truth for every URL in the app.
 * Never hard-code a path string in a component — import it from here.
 */
export const PATHS = {
  home: '/',
  login: '/login',
  register: '/register',
  resetPassword: '/reset-password',
  linkTelegram: '/link-telegram',
  account: '/account',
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
  team: 'team',
  faq: 'faq',
} as const;

export type LandingSection = (typeof LANDING_SECTIONS)[keyof typeof LANDING_SECTIONS];

export const EXTERNAL_LINKS = {
  /** The dashboard lives on the product server, not in this site. Override via VITE_DASHBOARD_URL. */
  dashboard: import.meta.env?.VITE_DASHBOARD_URL || 'https://servervision.duckdns.org/',
  telegramBot: 'https://t.me/SmmAgeSupportBot',
  /** "Buy us a coffee" link (Monobank jar, Buy Me a Coffee…). Empty = button is shown disabled. */
  donate: import.meta.env?.VITE_DONATE_URL || '',
} as const;
