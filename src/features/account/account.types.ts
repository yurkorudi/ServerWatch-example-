import type { PlanId } from '../pricing/pricing.types';

export type ServerStatus = 'online' | 'warning' | 'offline';

export interface ServerSummary {
  readonly id: string;
  readonly name: string;
  readonly status: ServerStatus;
  readonly region: string;
  readonly uptimePercent: number;
  /** How many times SerVision brought this server back without the user. */
  readonly autoRecoveries: number;
}

export interface UpgradeOffer {
  readonly plan: PlanId;
  readonly freeDays: number;
  readonly claimed: boolean;
}

export interface AccountOverview {
  readonly plan: PlanId;
  /** ISO date, only for time-limited plans (trial). */
  readonly planEndsAt: string | null;
  readonly servers: readonly ServerSummary[];
  readonly alertsSentLast30Days: number;
  readonly deploysLast30Days: number;
  readonly upgradeOffer: UpgradeOffer | null;
}

export interface AccountApi {
  getOverview(): Promise<AccountOverview>;
  claimUpgradeOffer(): Promise<AccountOverview>;
}
