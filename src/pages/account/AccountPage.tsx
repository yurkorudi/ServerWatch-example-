import { ExternalLink, LifeBuoy, LogOut, Rocket, Send, Server } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { EXTERNAL_LINKS, PATHS } from '../../routes/paths';
import { useI18n } from '../../i18n/I18nProvider';
import { usePageTitle } from '../../hooks/usePageTitle';
import { useAuth } from '../../features/auth/AuthProvider';
import { useAccountOverview } from '../../features/account/useAccountOverview';
import { StatCard } from '../../features/account/StatCard';
import { ServersTable } from '../../features/account/ServersTable';
import { DonatePanel, PlanPanel, TelegramPanel, UpgradePanel } from '../../features/account/SidePanels';
import { daysSince } from '../../lib/format';
import { Spinner } from '../../components/ui/Spinner';
import { Alert } from '../../components/ui/Alert';

/** Personal account. Rendered inside <RequireAuth>, so `user` is always present. */
export function AccountPage() {
  const { m } = useI18n();
  const t = m.account;
  usePageTitle(m.pageTitles.account);

  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { state, reload, claimUpgradeOffer } = useAccountOverview();

  if (!user) return null;

  const handleSignOut = async () => {
    // Leave the protected page first, otherwise RequireAuth would bounce to /login.
    navigate(PATHS.home);
    await signOut();
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-6 py-12">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-ink">{t.greeting(user.name)}</h1>
          <p className="text-sm text-muted">{t.memberFor(daysSince(user.createdAt))}</p>
        </div>
        <div className="flex items-center gap-2">
          <a href={EXTERNAL_LINKS.dashboard} className="btn-primary">
            {m.nav.dashboard}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-xs font-semibold text-muted transition-colors hover:text-red-300"
          >
            <LogOut className="h-3.5 w-3.5" />
            {m.auth.signOut}
          </button>
        </div>
      </header>

      {state.status === 'loading' && (
        <div className="flex justify-center py-20">
          <Spinner />
        </div>
      )}

      {state.status === 'error' && (
        <Alert tone="error">
          {t.loadError}{' '}
          <button type="button" onClick={() => void reload()} className="font-semibold underline">
            {t.retry}
          </button>
        </Alert>
      )}

      {state.status === 'ready' && (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard icon={Server} label={t.stats.servers} value={state.overview.servers.length} />
            <StatCard
              icon={LifeBuoy}
              label={t.stats.saves}
              value={state.overview.servers.reduce((sum, server) => sum + server.autoRecoveries, 0)}
              hint={t.stats.savesHint}
              highlighted
            />
            <StatCard icon={Send} label={t.stats.alerts} value={state.overview.alertsSentLast30Days} />
            <StatCard icon={Rocket} label={t.stats.deploys} value={state.overview.deploysLast30Days} />
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-ink">{t.servers.title}</h2>
                <a href={EXTERNAL_LINKS.dashboard} className="text-xs font-semibold text-accent hover:underline">
                  {t.servers.manage}
                </a>
              </div>
              <ServersTable servers={state.overview.servers} />
            </section>

            <aside className="space-y-4">
              <PlanPanel overview={state.overview} />
              <UpgradePanel overview={state.overview} isClaiming={state.isClaiming} onClaim={() => void claimUpgradeOffer()} />
              <TelegramPanel telegramUsername={user.telegramUsername} />
              <DonatePanel />
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
