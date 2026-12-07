import { CheckCircle2 } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';
import type { BillingPeriod, Plan, PlanId } from './pricing.types';
import { getDisplayPrice } from './pricing.utils';

interface PlanCardProps {
  readonly plan: Plan;
  readonly period: BillingPeriod;
  readonly onSelect: (planId: PlanId) => void;
}

export function PlanCard({ plan, period, onSelect }: PlanCardProps) {
  const { m } = useI18n();
  const copy = m.pricing.plans[plan.id];
  const price = getDisplayPrice(plan, period, m.pricing);
  const featured = plan.isFeatured === true;

  return (
    <article
      className={`relative flex flex-col gap-6 rounded-2xl bg-surface p-6 ${
        featured ? 'border-2 border-accent shadow-xl shadow-accent/5' : 'border border-line'
      }`}
    >
      {featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-3 py-0.5 text-[10px] font-mono font-bold uppercase text-black">
          {m.pricing.featuredBadge}
        </span>
      )}

      <header>
        <span className={`text-[11px] font-mono uppercase ${featured ? 'text-accent font-semibold' : 'text-muted'}`}>
          {copy.audience}
        </span>
        <h3 className="mt-1 text-xl font-bold text-ink">{copy.name}</h3>
        <p className="mt-2 min-h-[3.75rem] text-xs text-muted leading-relaxed">{copy.description}</p>
      </header>

      <div>
        <div className="font-mono text-3xl font-bold text-ink">
          {price.amount} <span className="text-xs font-normal text-dim">{price.suffix}</span>
        </div>
        <p className="mt-1 h-4 text-[11px] font-mono text-dim">{price.caption}</p>
      </div>

      <ul className="flex-1 space-y-3 text-xs text-ink">
        {copy.highlights.map((highlight) => (
          <li key={highlight} className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-accent" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => onSelect(plan.id)}
        className={`w-full rounded-xl py-2.5 text-xs font-semibold transition-colors ${
          featured
            ? 'bg-accent text-black hover:bg-accent-hover'
            : 'border border-line bg-surface-raised text-ink hover:bg-line'
        }`}
      >
        {copy.cta}
      </button>
    </article>
  );
}
