import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LANDING_SECTIONS } from '../../routes/paths';
import { FAQ_ENTRY_IDS, KNOWLEDGE_COPY, type KnowledgeEntryId } from '../../content/knowledge-base';
import { useI18n } from '../../i18n/I18nProvider';
import { SectionHeading } from '../../components/ui/SectionHeading';

export function FaqSection() {
  const { locale, m } = useI18n();
  const [openId, setOpenId] = useState<KnowledgeEntryId | null>(FAQ_ENTRY_IDS[0] ?? null);

  return (
    <section id={LANDING_SECTIONS.faq} className="scroll-mt-20 border-t border-line px-6 py-20">
      <div className="mx-auto max-w-3xl space-y-8">
        <SectionHeading eyebrow={m.faq.eyebrow} title={m.faq.title} />

        <div className="space-y-3">
          {FAQ_ENTRY_IDS.map((id) => {
            const entry = KNOWLEDGE_COPY[locale][id];
            const isOpen = id === openId;
            const panelId = `faq-panel-${id}`;

            return (
              <div key={id} className="overflow-hidden rounded-xl border border-line bg-surface">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : id)}
                  className="flex w-full items-center justify-between gap-4 p-4 text-left text-sm font-semibold text-ink sm:p-5"
                >
                  <span>{entry.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-accent' : 'text-dim'}`}
                  />
                </button>

                {isOpen && (
                  <div id={panelId} className="border-t border-line/50 px-5 pt-3 pb-5 text-xs leading-relaxed text-muted">
                    {entry.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-dim">{m.faq.askAssistant}</p>
      </div>
    </section>
  );
}
