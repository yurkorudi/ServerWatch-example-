import { Cpu, Database, FolderGit2, Rocket, Send, Server, type LucideIcon } from 'lucide-react';
import { LANDING_SECTIONS } from '../../routes/paths';
import { useI18n } from '../../i18n/I18nProvider';
import type { Messages } from '../../i18n/messages';
import { SectionHeading } from '../../components/ui/SectionHeading';

type FeatureId = keyof Messages['features']['items'];

/** Order and icons of the feature cards. Texts live in the i18n dictionaries. */
const FEATURES: readonly { readonly id: FeatureId; readonly icon: LucideIcon }[] = [
  { id: 'monitoring', icon: Cpu },
  { id: 'deploy', icon: Rocket },
  { id: 'github', icon: FolderGit2 },
  { id: 'vps', icon: Server },
  { id: 'alerts', icon: Send },
  { id: 'analytics', icon: Database },
];

export function FeaturesSection() {
  const { m } = useI18n();
  const t = m.features;

  return (
    <section id={LANDING_SECTIONS.features} className="scroll-mt-20 border-t border-line px-6 py-20">
      <div className="mx-auto max-w-6xl space-y-12">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ id, icon: Icon }) => (
            <article key={id} className="space-y-3 rounded-xl border border-line bg-surface p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-ink">{t.items[id].title}</h3>
              <p className="text-xs leading-relaxed text-muted">{t.items[id].text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
