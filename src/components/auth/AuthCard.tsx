import type { ReactNode } from 'react';

interface AuthCardProps {
  readonly title: string;
  readonly subtitle?: string;
  readonly children: ReactNode;
  readonly footer?: ReactNode;
}

/** Centered card used by login, registration, password reset and Telegram linking. */
export function AuthCard({ title, subtitle, children, footer }: AuthCardProps) {
  return (
    <div className="flex flex-1 items-start justify-center px-6 py-16 sm:py-24">
      <div className="w-full max-w-md space-y-6">
        <div className="space-y-6 rounded-2xl border border-line bg-surface/60 p-6 shadow-2xl sm:p-8">
          <header className="space-y-2 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-ink">{title}</h1>
            {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
          </header>
          {children}
        </div>
        {footer && <div className="text-center text-xs text-muted">{footer}</div>}
      </div>
    </div>
  );
}
