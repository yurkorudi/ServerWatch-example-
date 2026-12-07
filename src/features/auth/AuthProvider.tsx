import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { authApi } from './api';
import type { AuthApi, User } from './auth.types';

type AuthStatus = 'loading' | 'authenticated' | 'anonymous';

interface AuthContextValue {
  readonly status: AuthStatus;
  readonly user: User | null;
  readonly signIn: AuthApi['signIn'];
  readonly signUp: AuthApi['signUp'];
  readonly signInWithTelegram: AuthApi['signInWithTelegram'];
  readonly signOut: () => Promise<void>;
  /** Re-read the profile after it changed elsewhere (e.g. Telegram was linked). */
  readonly refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { readonly children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<AuthStatus>('loading');

  const applyUser = useCallback((next: User | null) => {
    setUser(next);
    setStatus(next ? 'authenticated' : 'anonymous');
  }, []);

  const refreshUser = useCallback(async () => {
    applyUser(await authApi.getCurrentUser().catch(() => null));
  }, [applyUser]);

  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  const value = useMemo<AuthContextValue>(
    () => ({
      status,
      user,
      refreshUser,
      signIn: async (input) => {
        const signedIn = await authApi.signIn(input);
        applyUser(signedIn);
        return signedIn;
      },
      signUp: async (input) => {
        const created = await authApi.signUp(input);
        applyUser(created);
        return created;
      },
      signInWithTelegram: async (data) => {
        const signedIn = await authApi.signInWithTelegram(data);
        applyUser(signedIn);
        return signedIn;
      },
      signOut: async () => {
        await authApi.signOut();
        applyUser(null);
      },
    }),
    [status, user, refreshUser, applyUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>');
  return context;
}
