import { useState } from 'react';
import { LANDING_SECTIONS } from '../../routes/paths';
import { useI18n } from '../../i18n/I18nProvider';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { TECHNOLOGIES, type TechnologyId } from './technologies.config';

export function TechnologiesSection() {
  const { m } = useI18n();
  const t = m.technologies;
  const [activeId, setActiveId] = useState<TechnologyId>(TECHNOLOGIES[0].id);
  const active = TECHNOLOGIES.find((tech) => tech.id === activeId) ?? TECHNOLOGIES[0];

  return (
    <section id={LANDING_SECTIONS.technologies} className="scroll-mt-20 border-t border-line bg-canvas-alt px-6 py-20">
      <div className="mx-auto max-w-6xl space-y-10">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />

        <div role="tablist" className="flex flex-wrap items-center justify-center gap-2">
          {TECHNOLOGIES.map((tech) => {
            const isActive = tech.id === activeId;
            return (
              <button
                key={tech.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(tech.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                  isActive ? 'bg-accent text-black shadow-md' : 'border border-line bg-surface text-muted hover:text-ink'
                }`}
              >
                {tech.label}
              </button>
            );
          })}
        </div>

        <div role="tabpanel" className="mx-auto max-w-3xl space-y-4 rounded-2xl border border-line bg-surface p-6 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-line pb-3 font-sans">
            <span className="text-sm font-semibold text-ink">{t.configuredFor(active.label)}</span>
            <span className="font-mono text-xs text-accent">{t.detected}</span>
          </div>

          <div className="space-y-2 rounded-lg border border-line bg-canvas p-4 text-muted">
            {active.lines.map((line) => (
              <div key={line}>{line}</div>
            ))}
            <div className="text-accent">{active.result}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
