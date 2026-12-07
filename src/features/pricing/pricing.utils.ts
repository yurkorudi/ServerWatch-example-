import type { Messages } from '../../i18n/messages';
import { YEARLY_PAID_MONTHS } from './pricing.config';
import type { BillingPeriod, DisplayPrice, FeatureValue, Plan } from './pricing.types';

const MONTHS_IN_YEAR = 12;

export const YEARLY_DISCOUNT_PERCENT = Math.round((1 - YEARLY_PAID_MONTHS / MONTHS_IN_YEAR) * 100);

function formatUsd(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

type PricingMessages = Messages['pricing'];

/** Pure function: plan + period → what the price card shows. */
export function getDisplayPrice(plan: Plan, period: BillingPeriod, t: PricingMessages): DisplayPrice {
  if (plan.trialDays) {
    return { amount: formatUsd(0), suffix: t.trialSuffix(plan.trialDays) };
  }

  if (period === 'monthly') {
    return { amount: formatUsd(plan.monthlyPriceUsd), suffix: t.perMonth };
  }

  const yearlyTotal = plan.monthlyPriceUsd * YEARLY_PAID_MONTHS;
  return {
    amount: formatUsd(yearlyTotal / MONTHS_IN_YEAR),
    suffix: t.perMonth,
    caption: t.billedYearly(formatUsd(yearlyTotal)),
  };
}

/** Text for a non-boolean table cell. Booleans are drawn as icons. */
export function formatFeatureValue(value: Exclude<FeatureValue, boolean>, t: PricingMessages): string {
  switch (value.kind) {
    case 'count':
      return value.value === 'unlimited' ? t.units.unlimited : String(value.value);
    case 'duration':
      return t.units[value.unit](value.value);
    case 'support':
      return t.support[value.level];
  }
}
