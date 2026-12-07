import type { AccountApi, AccountOverview } from '../features/account/account.types';
import { safeStorage } from '../lib/storage';
import { demoStore, simulateNetwork } from './demoStore';

const OFFER_CLAIMED_KEY = 'servision.demo.upgradeOfferClaimed';
const TRIAL_DAYS = 30;

const isBoolean = (value: unknown): value is boolean => typeof value === 'boolean';

function buildOverview(): AccountOverview {
  const user = demoStore.getUser();
  const createdAt = user ? new Date(user.createdAt) : new Date();
  const trialEndsAt = new Date(createdAt.getTime() + TRIAL_DAYS * 24 * 60 * 60 * 1000);
  const offerClaimed = safeStorage.read(OFFER_CLAIMED_KEY, isBoolean) ?? false;

  return {
    plan: offerClaimed ? 'developer' : 'free',
    planEndsAt: trialEndsAt.toISOString(),
    servers: [
      { id: 'srv-1', name: 'production-fra-core', status: 'online', region: 'Frankfurt (FRA1)', uptimePercent: 99.98, autoRecoveries: 4 },
      { id: 'srv-2', name: 'api-gateway-ams', status: 'online', region: 'Amsterdam (AMS3)', uptimePercent: 99.91, autoRecoveries: 2 },
      { id: 'srv-3', name: 'staging-waw', status: 'warning', region: 'Warsaw (WAW1)', uptimePercent: 98.7, autoRecoveries: 1 },
    ],
    alertsSentLast30Days: 23,
    deploysLast30Days: 41,
    upgradeOffer: { plan: 'developer', freeDays: 14, claimed: offerClaimed },
  };
}

/** Demo implementation with fixed sample servers. See src/mocks/README.md. */
export const mockAccountApi: AccountApi = {
  async getOverview() {
    await simulateNetwork(400);
    return buildOverview();
  },

  async claimUpgradeOffer() {
    await simulateNetwork();
    safeStorage.write(OFFER_CLAIMED_KEY, true);
    return buildOverview();
  },
};
