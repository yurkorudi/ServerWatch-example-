export type PlanId = 'free' | 'starter' | 'developer' | 'team';

export type BillingPeriod = 'monthly' | 'yearly';

/** `true` / `false` → ✓ / ✕ in the table, a string → shown as is ("5", "30 днів"). */
export type FeatureValue = boolean | string;

export interface Plan {
  readonly id: PlanId;
  readonly name: string;
  readonly audience: string;
  readonly description: string;
  readonly monthlyPriceUsd: number;
  /** Free plans are limited in time instead of being billed. */
  readonly trialDays?: number;
  readonly highlights: readonly string[];
  readonly ctaLabel: string;
  readonly isFeatured?: boolean;
}

export interface FeatureRow {
  readonly label: string;
  /** `Record<PlanId, …>` makes TypeScript fail if a plan is forgotten. */
  readonly values: Readonly<Record<PlanId, FeatureValue>>;
}

export interface FeatureGroup {
  readonly title: string;
  readonly rows: readonly FeatureRow[];
}

export interface DisplayPrice {
  readonly amount: string;
  readonly suffix: string;
  readonly caption?: string;
}
