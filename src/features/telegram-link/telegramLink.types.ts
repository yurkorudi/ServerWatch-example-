export type PinRequestResult =
  | {
      readonly status: 'sent';
      readonly expiresInSec: number;
      readonly resendInSec: number;
      /** Only the demo API returns it, so the flow can be tried without the real bot. */
      readonly debugPin?: string;
    }
  | {
      /** A bot can only message people who pressed Start in it first. */
      readonly status: 'start_bot_first';
      readonly startLink: string;
    };

export type PinVerifyError = 'invalid_pin' | 'expired' | 'too_many_attempts';

export type PinVerifyResult =
  | { readonly ok: true; readonly telegramUsername: string }
  | { readonly ok: false; readonly error: PinVerifyError; readonly attemptsLeft?: number };

/** Linking a Telegram account to a SerVision account with a one-time 4-digit PIN. */
export interface TelegramLinkApi {
  requestPin(username: string): Promise<PinRequestResult>;
  verifyPin(username: string, pin: string): Promise<PinVerifyResult>;
}
