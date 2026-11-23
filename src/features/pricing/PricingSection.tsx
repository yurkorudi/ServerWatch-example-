import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LANDING_SECTIONS } from '../../routes/paths';
import { useOnboarding } from '../../hooks/useOnboarding';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { PLANS, PRICING_FOOTNOTE } from './pricing.config';
import type { BillingPeriod } from './pricing.types';
import { BillingPeriodToggle } from './BillingPeriodToggle';
import { PlanCard } from './PlanCard';
import { ComparisonTable } from './ComparisonTable';

export function PricingSection() {
  const { startOnboarding } = useOnboarding();
  const [period, setPeriod] = useState<BillingPeriod>('monthly');
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);

  return (
    <section id={LANDING_SECTIONS.pricing} className="scroll-mt-20 border-t border-line bg-canvas-alt px-6 py-20">
      <div className="mx-auto max-w-6xl space-y-10">
        <SectionHeading
          eyebrow="Transparent Pricing"
          title="Тариф під будь-який масштаб"
          description="Почніть безкоштовно на 30 днів і переходьте на платний план, коли потрібен автодеплой, домени чи команда."
        />

        <div className="flex justify-center">
          <BillingPeriodToggle value={period} onChange={setPeriod} />
        </div>

        <div className="grid grid-cols-1 gap-6 pt-2 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} period={period} onSelect={startOnboarding} />
          ))}
        </div>

        <div className="space-y-4">
          <div className="flex justify-center">
            <button
              type="button"
              aria-expanded={isComparisonOpen}
              onClick={() => setIsComparisonOpen((open) => !open)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-muted hover:text-ink transition-colors"
            >
              {isComparisonOpen ? 'Сховати порівняння' : 'Порівняти всі можливості'}
              <ChevronDown className={`w-4 h-4 transition-transform ${isComparisonOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>
          {isComparisonOpen && <ComparisonTable />}
        </div>

        <p className="rounded-xl border border-line bg-canvas p-4 text-center text-xs text-muted">{PRICING_FOOTNOTE}</p>
      </div>
    </section>
  );
}
