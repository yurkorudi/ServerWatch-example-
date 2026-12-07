import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LANDING_SECTIONS, PATHS } from '../routes/paths';
import { BRAND } from '../config/brand';
import { useI18n } from '../i18n/I18nProvider';
import { usePageTitle } from '../hooks/usePageTitle';
import { MatrixRain } from '../components/effects/MatrixRain';

const MAX_SHOWN_PATH_LENGTH = 60;

export function NotFoundPage() {
  const { m } = useI18n();
  const t = m.notFound;
  usePageTitle(m.pageTitles.notFound);

  const { pathname } = useLocation();
  const shownPath = pathname.length > MAX_SHOWN_PATH_LENGTH ? `${pathname.slice(0, MAX_SHOWN_PATH_LENGTH)}…` : pathname;
  const prompt = `guest@${BRAND.name.toLowerCase()}:~$`;

  const suggestions = [
    { label: t.home, to: PATHS.home },
    { label: t.docs, to: PATHS.docs },
    { label: t.pricing, to: { pathname: PATHS.home, hash: LANDING_SECTIONS.pricing } },
  ];

  return (
    <div className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-24">
      <MatrixRain className="absolute inset-0 h-full w-full opacity-[0.12] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

      <div className="relative w-full max-w-xl space-y-8 text-center">
        <div className="space-y-3">
          <p className="font-mono text-7xl font-bold tracking-tighter text-accent sm:text-8xl">404</p>
          <h1 className="text-2xl font-bold text-ink">{t.title}</h1>
          <p className="text-sm text-muted">{t.text}</p>
        </div>

        <div className="overflow-hidden rounded-xl border border-line bg-surface text-left shadow-2xl">
          <div className="flex items-center gap-1.5 border-b border-line bg-[#0d120f] px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <div className="space-y-1.5 p-4 font-mono text-xs leading-relaxed">
            <p className="break-all text-muted">
              <span className="text-accent">{prompt}</span> cd {shownPath}
            </p>
            <p className="break-all text-red-400">{t.terminalError(shownPath)}</p>
            <p className="pt-2 text-muted">
              <span className="text-accent">{prompt}</span> {t.suggest}
            </p>
            <ul className="space-y-1 pl-4">
              {suggestions.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="inline-flex items-center gap-1.5 text-ink hover:text-accent">
                    <ArrowRight className="h-3 w-3 text-accent" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-accent">
              {prompt} <span className="inline-block h-3.5 w-2 translate-y-0.5 animate-pulse bg-accent" />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
