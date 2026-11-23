import type { BillingPeriod } from './pricing.types';
import { YEARLY_DISCOUNT_PERCENT } from './pricing.utils';

interface BillingPeriodToggleProps {
  readonly value: BillingPeriod;
  readonly onChange: (period: BillingPeriod) => void;
}

const OPTIONS: readonly { readonly value: BillingPeriod; readonly label: string }[] = [
  { value: 'monthly', label: 'Щомісяця' },
  { value: 'yearly', label: 'Щороку' },
];

export function BillingPeriodToggle({ value, onChange }: BillingPeriodToggleProps) {
  return (
    <div role="radiogroup" aria-label="Період оплати" className="inline-flex items-center gap-1 p-1 bg-surface border border-line rounded-xl">
      {OPTIONS.map((option) => {
        const isActive = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onChange(option.value)}
            className={`flex items-center gap-2 px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              isActive ? 'bg-accent text-black' : 'text-muted hover:text-ink'
            }`}
          >
            {option.label}
            {option.value === 'yearly' && (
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
