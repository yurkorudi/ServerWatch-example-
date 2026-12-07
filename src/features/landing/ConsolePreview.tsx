import { BRAND } from '../../config/brand';

interface PreviewCard {
  readonly label: string;
  readonly title: string;
  readonly status: string;
  readonly statusClassName: string;
  readonly details: string;
}

/** Decorative mock of the product console. Product UI text stays in English in both languages. */
const PREVIEW_CARDS: readonly PreviewCard[] = [
  {
    label: 'Server Health',
    title: 'production-fra-core',
    status: '159.65.122.84 · Online',
    statusClassName: 'text-accent',
    details: 'CPU: 28% · RAM: 64% · Disk: 42%',
  },
  {
    label: 'Active Deployment',
    title: 'saas-portal-web',
    status: 'Next.js 15 · #3c8291a',
    statusClassName: 'text-accent',
    details: 'Zero-downtime routing active',
  },
  {
    label: 'Telegram Bot Alerts',
    title: '@pablo_devops',
    status: 'Channel Verified ✓',
    statusClassName: 'text-telegram',
    details: 'Delay < 800ms',
  },
];

export function ConsolePreview() {
  return (
    <div aria-hidden className="mx-auto max-w-5xl pt-10">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface text-left shadow-2xl">
        <div className="flex items-center justify-between border-b border-line bg-[#0d120f] px-4 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full bg-red-500/80" />
            <span className="inline-block h-3 w-3 rounded-full bg-amber-500/80" />
            <span className="inline-block h-3 w-3 rounded-full bg-emerald-500/80" />
            <span className="ml-2 truncate font-mono text-xs text-dim">
              {BRAND.name.toLowerCase()}-cli — agent@production-fra-core: ~
            </span>
          </div>
          <div className="hidden shrink-0 rounded bg-accent/10 px-2 py-0.5 font-mono text-xs text-accent sm:block">Status: 99.98% Uptime</div>
        </div>

        <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-3">
          {PREVIEW_CARDS.map((card) => (
            <div key={card.label} className="space-y-2 rounded-xl border border-line bg-canvas p-4">
              <div className="font-mono text-xs uppercase text-dim">{card.label}</div>
              <div className="font-mono text-xl font-bold text-ink">{card.title}</div>
              <div className={`font-mono text-xs ${card.statusClassName}`}>{card.status}</div>
              <div className="pt-2 font-mono text-xs text-muted">{card.details}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
