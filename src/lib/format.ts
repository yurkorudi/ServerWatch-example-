import type { Locale } from '../i18n/locales';

const INTL_LOCALE: Readonly<Record<Locale, string>> = { en: 'en-US', uk: 'uk-UA' };
const DAY_MS = 24 * 60 * 60 * 1000;

export function formatDate(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], { day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(isoDate),
  );
}

/** Whole days from `fromIso` until `to` (never negative). */
export function daysSince(fromIso: string, to: Date = new Date()): number {
  return Math.max(0, Math.floor((to.getTime() - new Date(fromIso).getTime()) / DAY_MS));
}

/** Whole days left until `untilIso` (never negative, rounds up). */
export function daysUntil(untilIso: string, from: Date = new Date()): number {
  return Math.max(0, Math.ceil((new Date(untilIso).getTime() - from.getTime()) / DAY_MS));
}
