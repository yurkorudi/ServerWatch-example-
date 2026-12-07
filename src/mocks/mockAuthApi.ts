import type { AuthApi, User } from '../features/auth/auth.types';
import { demoStore, randomId, simulateNetwork } from './demoStore';

function nameFromEmail(email: string): string {
  return email.split('@')[0] ?? email;
}

/** Demo implementation: any valid email/password signs in. See src/mocks/README.md. */
export const mockAuthApi: AuthApi = {
  async getCurrentUser() {
    await simulateNetwork(150);
    return demoStore.getUser();
  },

  async signIn({ email }) {
    await simulateNetwork();
    const existing = demoStore.getUser();
    const user: User =
      existing && existing.email === email
        ? existing
        : { id: randomId(), name: nameFromEmail(email), email, telegramUsername: null, createdAt: new Date().toISOString() };
    demoStore.saveUser(user);
    return user;
  },

  async signUp({ name, email }) {
    await simulateNetwork();
    const user: User = { id: randomId(), name, email, telegramUsername: null, createdAt: new Date().toISOString() };
    demoStore.saveUser(user);
    return user;
  },

  async signInWithTelegram(data) {
    await simulateNetwork();
    // A real server verifies `data.hash` first (docs/telegram-login.md). The demo trusts it.
    const user: User = {
      id: randomId(),
      name: [data.first_name, data.last_name].filter(Boolean).join(' '),
      email: '',
      telegramUsername: data.username ?? null,
      createdAt: new Date().toISOString(),
    };
    demoStore.saveUser(user);
    return user;
  },

  async requestPasswordReset() {
    await simulateNetwork();
  },

  async signOut() {
    await simulateNetwork(150);
    demoStore.clearUser();
  },
};
