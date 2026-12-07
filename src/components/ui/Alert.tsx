import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import type { ReactNode } from 'react';

type AlertTone = 'error' | 'success' | 'info';

const TONES: Readonly<Record<AlertTone, { readonly icon: typeof Info; readonly className: string }>> = {
  error: { icon: AlertCircle, className: 'border-red-500/40 bg-red-500/10 text-red-300' },
  success: { icon: CheckCircle2, className: 'border-accent/40 bg-accent/10 text-ink' },
  info: { icon: Info, className: 'border-line bg-surface text-muted' },
};

export function Alert({ tone, children }: { readonly tone: AlertTone; readonly children: ReactNode }) {
  const { icon: Icon, className } = TONES[tone];
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={`flex gap-2.5 rounded-lg border p-3 text-xs leading-relaxed ${className}`}>
      <Icon className="mt-px h-4 w-4 shrink-0" />
      <div>{children}</div>
    </div>
  );
}
