import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LANDING_SECTIONS } from '../../routes/paths';
import { FAQ_ENTRIES } from '../../content/knowledge-base';
import { SectionHeading } from '../../components/ui/SectionHeading';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ENTRIES[0]?.id ?? null);

  return (
    <section id={LANDING_SECTIONS.faq} className="scroll-mt-20 border-t border-line px-6 py-20">
      <div className="mx-auto max-w-3xl space-y-8">
        <SectionHeading eyebrow="FAQ" title="Поширені запитання" />

        <div className="space-y-3">
          {FAQ_ENTRIES.map((entry) => {
            const isOpen = entry.id === openId;
            const panelId = `faq-panel-${entry.id}`;

            return (
              <div key={entry.id} className="overflow-hidden rounded-xl border border-line bg-surface">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : entry.id)}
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

        <p className="text-center text-xs text-dim">
          Не знайшли відповідь? Запитайте асистента в правому нижньому куті.
        </p>
      </div>
    </section>
  );
}
