/**
 * localStorage that never throws (private mode, blocked storage, bad JSON).
 * Only non-secret UI data belongs here — never passwords or tokens.
 */
export const safeStorage = {
  read<T>(key: string, isValid: (value: unknown) => value is T): T | null {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return null;
      const parsed: unknown = JSON.parse(raw);
      return isValid(parsed) ? parsed : null;
    } catch {
      return null;
    }
  },

  write(key: string, value: unknown): void {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Not critical: the value simply won't survive a reload.
    }
  },

  remove(key: string): void {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // ignore
    }
  },
};
