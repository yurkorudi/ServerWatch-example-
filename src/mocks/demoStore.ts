import { safeStorage } from '../lib/storage';
import type { User } from '../features/auth/auth.types';

/**
 * Demo-only "database": the signed-in user profile in localStorage.
 * Holds no password or token — a real backend keeps the session in an httpOnly cookie.
 */
const USER_KEY = 'servision.demo.user';

function isUser(value: unknown): value is User {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.email === 'string' &&
    typeof candidate.createdAt === 'string' &&
    (candidate.telegramUsername === null || typeof candidate.telegramUsername === 'string')
  );
}

export const demoStore = {
  getUser: (): User | null => safeStorage.read(USER_KEY, isUser),
  saveUser: (user: User): void => safeStorage.write(USER_KEY, user),
  clearUser: (): void => safeStorage.remove(USER_KEY),
};

/** Fake network latency so loading states are visible. */
export const simulateNetwork = (ms = 600) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export function randomId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}
