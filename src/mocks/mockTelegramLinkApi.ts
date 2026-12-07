import { PIN_LENGTH } from '../lib/validation';
import type { TelegramLinkApi } from '../features/telegram-link/telegramLink.types';
import { demoStore, simulateNetwork } from './demoStore';

const PIN_TTL_SEC = 10 * 60;
const RESEND_COOLDOWN_SEC = 60;
const MAX_ATTEMPTS = 5;

interface PendingPin {
  readonly username: string;
  readonly pin: string;
  readonly expiresAt: number;
  attemptsLeft: number;
}

let pending: PendingPin | null = null;

function generatePin(): string {
  const [value = 0] = crypto.getRandomValues(new Uint32Array(1));
  return String(value % 10 ** PIN_LENGTH).padStart(PIN_LENGTH, '0');
}

/** Demo implementation: returns the PIN to the page instead of sending it via the bot. */
export const mockTelegramLinkApi: TelegramLinkApi = {
  async requestPin(username) {
    await simulateNetwork();
    pending = { username, pin: generatePin(), expiresAt: Date.now() + PIN_TTL_SEC * 1000, attemptsLeft: MAX_ATTEMPTS };
    return { status: 'sent', expiresInSec: PIN_TTL_SEC, resendInSec: RESEND_COOLDOWN_SEC, debugPin: pending.pin };
  },

  async verifyPin(username, pin) {
    await simulateNetwork();
    if (!pending || pending.username !== username || Date.now() > pending.expiresAt) {
      return { ok: false, error: 'expired' };
    }
    if (pending.attemptsLeft <= 0) {
      return { ok: false, error: 'too_many_attempts' };
    }
    if (pending.pin !== pin) {
      pending.attemptsLeft -= 1;
      return pending.attemptsLeft > 0
        ? { ok: false, error: 'invalid_pin', attemptsLeft: pending.attemptsLeft }
        : { ok: false, error: 'too_many_attempts' };
    }

    pending = null;
    const user = demoStore.getUser();
    if (user) demoStore.saveUser({ ...user, telegramUsername: username });
    return { ok: true, telegramUsername: username };
  },
};
