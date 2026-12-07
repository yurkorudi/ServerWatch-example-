export interface User {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  /** Linked Telegram username without "@", or null. */
  readonly telegramUsername: string | null;
  /** ISO date of registration. */
  readonly createdAt: string;
}

/** Payload the Telegram Login Widget passes to the page. Must be verified on the server. */
export interface TelegramAuthData {
  readonly id: number;
  readonly first_name: string;
  readonly last_name?: string;
  readonly username?: string;
  readonly photo_url?: string;
  readonly auth_date: number;
  readonly hash: string;
}

export type AuthErrorCode = 'invalid_credentials' | 'email_taken' | 'telegram_auth_failed' | 'network';

export class AuthError extends Error {
  readonly code: AuthErrorCode;

  constructor(code: AuthErrorCode) {
    super(code);
    this.name = 'AuthError';
    this.code = code;
  }
}

/**
 * Everything the site needs from the auth backend.
 * The real implementation talks to the SerVision server (session in an httpOnly cookie);
 * see docs/telegram-login.md for the Telegram part.
 */
export interface AuthApi {
  getCurrentUser(): Promise<User | null>;
  signIn(input: { readonly email: string; readonly password: string }): Promise<User>;
  signUp(input: { readonly name: string; readonly email: string; readonly password: string }): Promise<User>;
  signInWithTelegram(data: TelegramAuthData): Promise<User>;
  /** Always resolves the same way, whether the email exists or not (no account enumeration). */
  requestPasswordReset(email: string): Promise<void>;
  signOut(): Promise<void>;
}
