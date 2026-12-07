import { Fragment } from 'react';
import { Check, Minus } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';
import { FEATURE_GROUPS, PLANS } from './pricing.config';
import type { FeatureValue } from './pricing.types';
import { formatFeatureValue } from './pricing.utils';

function FeatureCell({ value }: { readonly value: FeatureValue }) {
  const { m } = useI18n();
  if (value === true) return <Check aria-label={m.pricing.yes} className="mx-auto w-4 h-4 text-accent" />;
  if (value === false) return <Minus aria-label={m.pricing.no} className="mx-auto w-4 h-4 text-dim" />;
  return <span className="text-ink">{formatFeatureValue(value, m.pricing)}</span>;
}

export function ComparisonTable() {
  const { m } = useI18n();

  return (
    <div className="overflow-x-auto rounded-2xl border border-line">
      <table className="w-full min-w-[640px] text-xs">
        <thead className="bg-surface">
          <tr>
            <th scope="col" className="p-4 text-left font-semibold text-muted">
              {m.pricing.featuresColumn}
            </th>
            {PLANS.map((plan) => (
              <th
                key={plan.id}
                scope="col"
                className={`p-4 text-center font-semibold ${plan.isFeatured ? 'text-accent' : 'text-ink'}`}
              >
                {m.pricing.plans[plan.id].name}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {FEATURE_GROUPS.map((group) => (
            <Fragment key={group.id}>
              <tr className="bg-canvas">
                <th
                  scope="colgroup"
                  colSpan={PLANS.length + 1}
                  className="px-4 pt-5 pb-2 text-left text-[11px] font-mono uppercase tracking-wider text-accent"
                >
                  {m.pricing.groups[group.id]}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.id} className="border-t border-line/60">
                  <th scope="row" className="p-4 text-left font-normal text-muted">
                    {m.pricing.rows[row.id]}
                  </th>
                  {PLANS.map((plan) => (
                    <td key={plan.id} className="p-4 text-center">
                      <FeatureCell value={row.values[plan.id]} />
                    </td>
                  ))}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
