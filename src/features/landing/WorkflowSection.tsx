import { LANDING_SECTIONS } from '../../routes/paths';
import { useI18n } from '../../i18n/I18nProvider';
import { SectionHeading } from '../../components/ui/SectionHeading';

export function WorkflowSection() {
  const { m } = useI18n();
  const t = m.workflow;

  return (
    <section id={LANDING_SECTIONS.workflow} className="scroll-mt-20 border-t border-line px-6 py-20">
      <div className="mx-auto max-w-6xl space-y-12">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />

        <ol className="grid grid-cols-1 gap-4 md:grid-cols-4">
          {t.steps.map((step, index) => (
            <li key={step.title} className="space-y-3 rounded-xl border border-line bg-surface p-5">
              <span className="font-mono text-2xl font-bold text-accent">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="text-sm font-bold text-ink">{step.title}</h3>
              <p className="text-xs text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
