import type { AccountApi } from '../account.types';
import { mockAccountApi } from '../../../mocks/mockAccountApi';

/**
 * The one place that decides which implementation the site uses.
 * Swap the demo for the real server client here when the backend is ready.
 */
export const accountApi: AccountApi = mockAccountApi;
