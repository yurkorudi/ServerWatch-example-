import { Link } from 'react-router-dom';
import type { ContentDocument } from '../../content/content.types';
import type { Localized } from '../../i18n/locales';
import { useI18n } from '../../i18n/I18nProvider';
import { ContentBlockView } from './ContentBlockView';

interface ContentPageProps {
  readonly content: Localized<ContentDocument>;
}

/** Shared layout for docs and legal pages: header, sticky table of contents, sections. */
export function ContentPage({ content }: ContentPageProps) {
  const { locale, m } = useI18n();
  const document = content[locale];

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-16">
      <header className="max-w-3xl space-y-3 border-b border-line pb-10">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">{document.eyebrow}</span>
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">{document.title}</h1>
        <p className="text-sm leading-relaxed text-muted">{document.intro}</p>
        <p className="font-mono text-[11px] text-dim">
          {m.content.updated}: {document.updatedAt}
        </p>
      </header>

      <div className="mt-10 grid gap-12 lg:grid-cols-[220px_1fr]">
        <nav aria-label={m.content.tableOfContents} className="hidden lg:block">
          <ul className="sticky top-24 space-y-2 text-xs">
            {document.sections.map((section) => (
              <li key={section.id}>
                <Link to={{ hash: section.id }} className="block text-muted transition-colors hover:text-accent">
                  {section.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <article className="min-w-0 max-w-3xl space-y-12">
          {document.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
              <h2 className="text-xl font-bold text-ink">{section.title}</h2>
              {section.blocks.map((block, index) => (
                // Blocks are static content, their order never changes — index is a safe key.
                <ContentBlockView key={index} block={block} />
              ))}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
