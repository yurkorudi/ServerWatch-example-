import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Gift, Send, Sparkles } from 'lucide-react';
import { EXTERNAL_LINKS, LANDING_SECTIONS, PATHS } from '../../routes/paths';
import { useI18n } from '../../i18n/I18nProvider';
import { daysUntil, formatDate } from '../../lib/format';
import type { AccountOverview } from './account.types';

function Panel({ children, accent = false }: { readonly children: ReactNode; readonly accent?: boolean }) {
  return (
    <section className={`space-y-3 rounded-xl border p-5 ${accent ? 'border-accent/40 bg-accent/5' : 'border-line bg-surface'}`}>
      {children}
    </section>
  );
}

export function PlanPanel({ overview }: { readonly overview: AccountOverview }) {
  const { locale, m } = useI18n();
  const t = m.account.plan;

  return (
    <Panel>
      <h2 className="text-xs font-medium text-muted">{t.title}</h2>
      <p className="text-xl font-bold text-ink">{m.pricing.plans[overview.plan].name}</p>
      {overview.plan === 'free' && overview.planEndsAt && (
        <p className="text-xs text-muted">
          {t.endsOn(formatDate(overview.planEndsAt, locale))} · <span className="text-accent">{t.daysLeft(daysUntil(overview.planEndsAt))}</span>
        </p>
      )}
      <Link to={{ pathname: PATHS.home, hash: LANDING_SECTIONS.pricing }} className="inline-block text-xs font-semibold text-accent hover:underline">
        {t.compare}
      </Link>
    </Panel>
  );
}

interface UpgradePanelProps {
  readonly overview: AccountOverview;
  readonly isClaiming: boolean;
  readonly onClaim: () => void;
}

export function UpgradePanel({ overview, isClaiming, onClaim }: UpgradePanelProps) {
  const { m } = useI18n();
  const t = m.account.upgrade;
  const offer = overview.upgradeOffer;
  if (!offer) return null;

  const planName = m.pricing.plans[offer.plan].name;

  return (
    <Panel accent>
      <div className="flex items-center gap-2 text-accent">
        {offer.claimed ? <Sparkles className="h-4 w-4" /> : <Gift className="h-4 w-4" />}
        <h2 className="text-sm font-bold text-ink">{offer.claimed ? t.claimed(planName) : t.title(planName, offer.freeDays)}</h2>
      </div>
      {!offer.claimed && (
        <>
          <p className="text-xs leading-relaxed text-muted">{t.text}</p>
          <button type="button" onClick={onClaim} disabled={isClaiming} className="btn-primary w-full justify-center py-2.5 disabled:opacity-50">
            {t.cta}
          </button>
        </>
      )}
    </Panel>
  );
}

export function TelegramPanel({ telegramUsername }: { readonly telegramUsername: string | null }) {
  const { m } = useI18n();
  const t = m.account.telegram;

  return (
    <Panel>
      <div className="flex items-center gap-2">
        <Send className="h-4 w-4 text-telegram" />
        <h2 className="text-sm font-bold text-ink">{t.title}</h2>
      </div>
      {telegramUsername ? (
        <p className="text-xs text-muted">{t.linked(telegramUsername)}</p>
      ) : (
        <>
          <p className="text-xs text-amber-300">{t.notLinked}</p>
          <Link to={PATHS.linkTelegram} className="inline-block text-xs font-semibold text-accent hover:underline">
            {t.link}
          </Link>
        </>
      )}
    </Panel>
  );
}

export function DonatePanel() {
  const { m } = useI18n();
  const t = m.account.donate;
  const isConfigured = EXTERNAL_LINKS.donate.length > 0;

  return (
    <Panel>
      <div className="flex items-center gap-2">
        <Coffee className="h-4 w-4 text-amber-300" />
        <h2 className="text-sm font-bold text-ink">{t.title}</h2>
      </div>
      <p className="text-xs leading-relaxed text-muted">{t.text}</p>
      {isConfigured ? (
        <a
          href={EXTERNAL_LINKS.donate}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-300 py-2.5 text-xs font-semibold text-black transition-colors hover:bg-amber-200"
        >
          <Coffee className="h-4 w-4" />
          {t.cta}
        </a>
      ) : (
        <button
          type="button"
          disabled
          title={t.notConfigured}
          className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-amber-300/40 py-2.5 text-xs font-semibold text-black/70"
        >
          <Coffee className="h-4 w-4" />
          {t.cta}
        </button>
      )}
    </Panel>
  );
}
