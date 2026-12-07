export const LOCALES = ['en', 'uk'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

/** Short labels for the language switcher. */
export const LOCALE_LABELS: Readonly<Record<Locale, string>> = {
  en: 'EN',
  uk: 'UA',
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/** Content that must exist in every language. Missing a locale is a compile error. */
export type Localized<T> = Readonly<Record<Locale, T>>;
