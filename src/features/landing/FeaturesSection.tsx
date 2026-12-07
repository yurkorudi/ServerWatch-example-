import {
  Activity,
  FolderGit2,
  History,
  LifeBuoy,
  Send,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Terminal,
  type LucideIcon,
} from 'lucide-react';
import { LANDING_SECTIONS } from '../../routes/paths';
import { useI18n } from '../../i18n/I18nProvider';
import type { Messages } from '../../i18n/messages';
import { SectionHeading } from '../../components/ui/SectionHeading';

type FeatureId = keyof Messages['features']['items'];

/** Order and icons of the feature cards. Texts live in the i18n dictionaries. */
const FEATURES: readonly { readonly id: FeatureId; readonly icon: LucideIcon }[] = [
  { id: 'monitoring', icon: Activity },
  { id: 'autoRecovery', icon: LifeBuoy },
  { id: 'agent', icon: Terminal },
  { id: 'deploy', icon: FolderGit2 },
  { id: 'projects', icon: SlidersHorizontal },
  { id: 'history', icon: History },
  { id: 'alerts', icon: Send },
  { id: 'vps', icon: Server },
  { id: 'security', icon: ShieldCheck },
];

export function FeaturesSection() {
  const { m } = useI18n();
  const t = m.features;

  return (
    <section id={LANDING_SECTIONS.features} className="scroll-mt-20 border-t border-line px-6 py-20">
      <div className="mx-auto max-w-6xl space-y-12">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ id, icon: Icon }) => {
            const feature = t.items[id];
            return (
              <article key={id} className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent/40">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-ink">{feature.title}</h3>
                <p className="flex-1 text-xs leading-relaxed text-muted">{feature.text}</p>
                <ul className="flex flex-wrap gap-1.5 pt-1">
                  {feature.points.map((point) => (
                    <li key={point} className="rounded-md border border-line bg-canvas px-2 py-1 font-mono text-[10px] text-dim">
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
