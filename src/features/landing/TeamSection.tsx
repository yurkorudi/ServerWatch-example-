import { LANDING_SECTIONS } from '../../routes/paths';
import { TEAM } from '../../config/team';
import { useI18n } from '../../i18n/I18nProvider';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { SocialLinks } from '../../components/ui/SocialIcon';

export function TeamSection() {
  const { locale, m } = useI18n();

  return (
    <section id={LANDING_SECTIONS.team} className="scroll-mt-20 border-t border-line bg-canvas-alt px-6 py-20">
      <div className="mx-auto max-w-4xl space-y-10">
        <SectionHeading eyebrow={m.team.eyebrow} title={m.team.title} description={m.team.description} />

        <ul className="grid gap-5 sm:grid-cols-2">
          {TEAM.map((member) => (
            <li key={member.id} className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5">
              <span
                aria-hidden
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-mono text-lg font-bold text-accent"
              >
                {member.initials}
              </span>
              <div className="min-w-0 flex-1 space-y-1">
                <h3 className="truncate text-base font-bold text-ink">{member.name[locale]}</h3>
                <p className="text-xs text-muted">{member.role[locale]}</p>
              </div>
              {member.links.length > 0 && <SocialLinks links={member.links} size="sm" />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
