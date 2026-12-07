import { useI18n } from '../../i18n/I18nProvider';
import type { ServerStatus, ServerSummary } from './account.types';

const STATUS_DOT: Readonly<Record<ServerStatus, string>> = {
  online: 'bg-accent',
  warning: 'bg-amber-400',
  offline: 'bg-red-500',
};

export function ServersTable({ servers }: { readonly servers: readonly ServerSummary[] }) {
  const { m } = useI18n();
  const t = m.account.servers;

  if (servers.length === 0) {
    return <p className="rounded-xl border border-dashed border-line p-6 text-center text-sm text-muted">{t.empty}</p>;
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[520px] text-xs">
        <thead className="bg-surface text-left text-muted">
          <tr>
            <th scope="col" className="p-3 font-medium">{t.name}</th>
            <th scope="col" className="p-3 font-medium">{t.region}</th>
            <th scope="col" className="p-3 font-medium">{t.status}</th>
            <th scope="col" className="p-3 text-right font-medium">{t.uptime}</th>
            <th scope="col" className="p-3 text-right font-medium">{t.saves}</th>
          </tr>
        </thead>
        <tbody>
          {servers.map((server) => (
            <tr key={server.id} className="border-t border-line/60">
              <th scope="row" className="p-3 text-left font-mono font-semibold text-ink">{server.name}</th>
              <td className="p-3 text-muted">{server.region}</td>
              <td className="p-3">
                <span className="inline-flex items-center gap-1.5 text-ink">
                  <span className={`h-2 w-2 rounded-full ${STATUS_DOT[server.status]}`} />
                  {t.statuses[server.status]}
                </span>
              </td>
              <td className="p-3 text-right font-mono text-ink">{server.uptimePercent.toFixed(2)}%</td>
              <td className="p-3 text-right font-mono text-accent">{server.autoRecoveries}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
