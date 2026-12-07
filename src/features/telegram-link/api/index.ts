import type { TelegramLinkApi } from '../telegramLink.types';
import { mockTelegramLinkApi } from '../../../mocks/mockTelegramLinkApi';

/**
 * The one place that decides which implementation the site uses.
 * Swap the demo for the real server client here when the backend is ready.
 */
export const telegramLinkApi: TelegramLinkApi = mockTelegramLinkApi;
