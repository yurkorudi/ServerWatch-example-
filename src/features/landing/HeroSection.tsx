import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LANDING_SECTIONS, PATHS } from '../../routes/paths';
import { useGetStartedPath } from '../auth/useGetStartedPath';
import { useI18n } from '../../i18n/I18nProvider';
import { MatrixRain } from '../../components/effects/MatrixRain';
import { ConsolePreview } from './ConsolePreview';

export function HeroSection() {
  const { m } = useI18n();
  const t = m.hero;
  const getStartedPath = useGetStartedPath();

  return (
    <section className="relative overflow-hidden px-6 pt-16 pb-20 md:pt-24 md:pb-28">
      {/* Background: matrix rain fading out towards the edges, plus a soft glow behind the title. */}
      <MatrixRain className="absolute inset-0 h-full w-full opacity-[0.22] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute top-1/4 left-1/2 h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/8 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span>{t.badge}</span>
        </div>

        <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight text-balance text-ink sm:text-5xl md:text-6xl">
          {t.titleStart} <span className="text-accent">{t.titleAccent}</span> {t.titleEnd}
        </h1>

        <p className="mx-auto max-w-2xl text-base leading-relaxed text-balance text-muted sm:text-lg">{t.subtitle}</p>

        <div className="flex flex-col items-center justify-center gap-3 pt-4 sm:flex-row">
          <Link
            to={getStartedPath}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-black shadow-lg transition-all hover:bg-accent-hover hover:shadow-accent/20 sm:w-auto"
          >
            <span>{t.primaryCta}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to={{ pathname: PATHS.home, hash: LANDING_SECTIONS.pricing }}
            className="w-full rounded-xl border border-line bg-surface px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-raised sm:w-auto"
          >
            {t.secondaryCta}
          </Link>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-6 pt-6 font-mono text-xs text-dim">
          {t.trustPoints.map((point) => (
            <li key={point}>✓ {point}</li>
          ))}
        </ul>

        <ConsolePreview />
      </div>
    </section>
  );
}
