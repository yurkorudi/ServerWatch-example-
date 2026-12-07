import type { DurationUnit, FeatureGroup, FeatureValue, Plan, SupportLevel } from './pricing.types';

/** Yearly billing = pay for 10 months, get 12. */
export const YEARLY_PAID_MONTHS = 10;

export const PLANS: readonly Plan[] = [
  { id: 'free', monthlyPriceUsd: 0, trialDays: 30 },
  { id: 'starter', monthlyPriceUsd: 9 },
  { id: 'developer', monthlyPriceUsd: 20, isFeatured: true },
  { id: 'team', monthlyPriceUsd: 49 },
];

// Small helpers keep the table below readable.
const YES = true;
const NO = false;
const count = (value: number | 'unlimited'): FeatureValue => ({ kind: 'count', value });
const UNLIMITED = count('unlimited');
const duration = (value: number, unit: DurationUnit): FeatureValue => ({ kind: 'duration', value, unit });
const support = (level: SupportLevel): FeatureValue => ({ kind: 'support', level });

export const FEATURE_GROUPS: readonly FeatureGroup[] = [
  {
    id: 'monitoring',
    rows: [
      { id: 'servers', values: { free: count(3), starter: count(5), developer: count(15), team: UNLIMITED } },
      {
        id: 'checkInterval',
        values: {
          free: duration(60, 'seconds'),
          starter: duration(30, 'seconds'),
          developer: duration(15, 'seconds'),
          team: duration(10, 'seconds'),
        },
      },
      {
        id: 'metricsHistory',
        values: {
          free: duration(24, 'hours'),
          starter: duration(7, 'days'),
          developer: duration(30, 'days'),
          team: duration(90, 'days'),
        },
      },
      { id: 'telegramAlerts', values: { free: YES, starter: YES, developer: YES, team: YES } },
      { id: 'autoRecovery', values: { free: NO, starter: YES, developer: YES, team: YES } },
      { id: 'customThresholds', values: { free: NO, starter: YES, developer: YES, team: YES } },
    ],
  },
  {
    id: 'deploy',
    rows: [
      { id: 'autoDeployProjects', values: { free: NO, starter: count(3), developer: UNLIMITED, team: UNLIMITED } },
      { id: 'previewDeploys', values: { free: NO, starter: NO, developer: YES, team: YES } },
      { id: 'rollback', values: { free: NO, starter: NO, developer: YES, team: YES } },
      {
        id: 'logRetention',
        values: { free: NO, starter: duration(7, 'days'), developer: duration(30, 'days'), team: duration(90, 'days') },
      },
    ],
  },
  {
    id: 'domains',
    rows: [
      { id: 'subdomain', values: { free: NO, starter: YES, developer: YES, team: YES } },
      { id: 'customDomains', values: { free: NO, starter: count(1), developer: UNLIMITED, team: UNLIMITED } },
    ],
  },
  {
    id: 'team',
    rows: [
      { id: 'members', values: { free: count(1), starter: count(1), developer: count(1), team: count(10) } },
      { id: 'rolesAudit', values: { free: NO, starter: NO, developer: NO, team: YES } },
      {
        id: 'support',
        values: { free: support('docs'), starter: support('email'), developer: support('email'), team: support('priority') },
      },
    ],
  },
];
