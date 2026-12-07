import type { AuthApi } from '../auth.types';
import { mockAuthApi } from '../../../mocks/mockAuthApi';

/**
 * The one place that decides which implementation the site uses.
 * Swap the demo for the real server client here when the backend is ready.
 */
export const authApi: AuthApi = mockAuthApi;
