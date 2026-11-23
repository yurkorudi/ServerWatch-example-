import { YEARLY_PAID_MONTHS } from './pricing.config';
import type { BillingPeriod, DisplayPrice, Plan } from './pricing.types';

const MONTHS_IN_YEAR = 12;

export const YEARLY_DISCOUNT_PERCENT = Math.round((1 - YEARLY_PAID_MONTHS / MONTHS_IN_YEAR) * 100);

function formatUsd(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

/** Pure function: plan + period → what the price card shows. */
export function getDisplayPrice(plan: Plan, period: BillingPeriod): DisplayPrice {
  if (plan.trialDays) {
    return { amount: formatUsd(0), suffix: `/ перші ${plan.trialDays} днів` };
  }

  if (period === 'monthly') {
    return { amount: formatUsd(plan.monthlyPriceUsd), suffix: '/ місяць' };
  }

  const yearlyTotal = plan.monthlyPriceUsd * YEARLY_PAID_MONTHS;
  return {
    amount: formatUsd(yearlyTotal / MONTHS_IN_YEAR),
    suffix: '/ місяць',
    caption: `${formatUsd(yearlyTotal)} раз на рік`,
  };
}
