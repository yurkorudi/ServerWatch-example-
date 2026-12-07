import type { Messages } from '../../i18n/messages';
import { AuthError } from './auth.types';

/** Turns any thrown value into a message for the form. */
export function authErrorMessage(error: unknown, m: Messages): string {
  const code = error instanceof AuthError ? error.code : 'network';
  return m.auth.errors[code];
}
