export type PlanId = 'free' | 'starter' | 'developer' | 'team';

export type BillingPeriod = 'monthly' | 'yearly';

export type SupportLevel = 'docs' | 'email' | 'priority';

export type DurationUnit = 'seconds' | 'hours' | 'days';

/**
 * Language-neutral value of a feature for one plan.
 * The comparison table turns it into text for the current language.
 */
export type FeatureValue =
  | boolean
  | { readonly kind: 'count'; readonly value: number | 'unlimited' }
  | { readonly kind: 'duration'; readonly value: number; readonly unit: DurationUnit }
  | { readonly kind: 'support'; readonly level: SupportLevel };

export interface Plan {
  readonly id: PlanId;
  readonly monthlyPriceUsd: number;
  /** Free plans are limited in time instead of being billed. */
  readonly trialDays?: number;
  readonly isFeatured?: boolean;
}

export type FeatureGroupId = 'monitoring' | 'deploy' | 'domains' | 'team';

export type FeatureRowId =
  | 'servers'
  | 'checkInterval'
  | 'metricsHistory'
  | 'telegramAlerts'
  | 'autoRecovery'
  | 'customThresholds'
  | 'autoDeployProjects'
  | 'previewDeploys'
  | 'rollback'
  | 'logRetention'
  | 'subdomain'
  | 'customDomains'
  | 'members'
  | 'rolesAudit'
  | 'support';

export interface FeatureRow {
  readonly id: FeatureRowId;
  /** `Record<PlanId, …>` makes TypeScript fail if a plan is forgotten. */
  readonly values: Readonly<Record<PlanId, FeatureValue>>;
}

export interface FeatureGroup {
  readonly id: FeatureGroupId;
  readonly rows: readonly FeatureRow[];
}

/** Texts of one plan card, per language (see i18n messages). */
export interface PlanCopy {
  readonly name: string;
  readonly audience: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly cta: string;
}

export interface DisplayPrice {
  readonly amount: string;
  readonly suffix: string;
  readonly caption?: string;
}
