export const MIN_PASSWORD_LENGTH = 8;
export const MAX_NAME_LENGTH = 80;

/** Pragmatic check — the server does the real validation. */
export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidPassword(value: string): boolean {
  return value.length >= MIN_PASSWORD_LENGTH;
}

/** Telegram usernames: 5–32 chars, letters, digits and underscores. A leading "@" is allowed. */
export function normalizeTelegramUsername(value: string): string {
  return value.trim().replace(/^@/, '');
}

export function isValidTelegramUsername(value: string): boolean {
  return /^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(normalizeTelegramUsername(value));
}

export const PIN_LENGTH = 4;

export function isValidPin(value: string): boolean {
  return new RegExp(`^\\d{${PIN_LENGTH}}$`).test(value);
}
