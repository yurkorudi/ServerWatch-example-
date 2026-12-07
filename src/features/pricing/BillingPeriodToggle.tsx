import { useI18n } from '../../i18n/I18nProvider';
import type { BillingPeriod } from './pricing.types';
import { YEARLY_DISCOUNT_PERCENT } from './pricing.utils';

interface BillingPeriodToggleProps {
  readonly value: BillingPeriod;
  readonly onChange: (period: BillingPeriod) => void;
}

const PERIODS: readonly BillingPeriod[] = ['monthly', 'yearly'];

export function BillingPeriodToggle({ value, onChange }: BillingPeriodToggleProps) {
  const { m } = useI18n();

  return (
    <div role="radiogroup" aria-label={m.pricing.periodLabel} className="inline-flex items-center gap-1 p-1 bg-surface border border-line rounded-xl">
      {PERIODS.map((period) => {
        const isActive = period === value;
        return (
          <button
            key={period}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onChange(period)}
            className={`flex items-center gap-2 px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              isActive ? 'bg-accent text-black' : 'text-muted hover:text-ink'
            }`}
          >
            {m.pricing.periods[period]}
            {period === 'yearly' && (
              <span className={`text-[10px] font-mono ${isActive ? 'text-black/70' : 'text-accent'}`}>
                −{YEARLY_DISCOUNT_PERCENT}%
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
