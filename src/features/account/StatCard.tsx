import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  readonly icon: LucideIcon;
  readonly label: string;
  readonly value: number | string;
  readonly hint?: string;
  readonly highlighted?: boolean;
}

export function StatCard({ icon: Icon, label, value, hint, highlighted = false }: StatCardProps) {
  return (
    <div className={`rounded-xl border p-5 ${highlighted ? 'border-accent/40 bg-accent/5' : 'border-line bg-surface'}`}>
      <div className="flex items-center justify-between text-xs text-muted">
        <span>{label}</span>
        <Icon className={`h-4 w-4 ${highlighted ? 'text-accent' : 'text-dim'}`} />
      </div>
      <div className={`mt-3 font-mono text-3xl font-bold ${highlighted ? 'text-accent' : 'text-ink'}`}>{value}</div>
      {hint && <p className="mt-1 text-[11px] text-dim">{hint}</p>}
    </div>
  );
}
