import { Link } from 'react-router-dom';
import { PATHS, type AppPath } from '../../routes/paths';
import { useI18n } from '../../i18n/I18nProvider';
import type { Messages } from '../../i18n/messages';
import { BRAND } from '../../config/brand';
import { Logo } from '../ui/Logo';
import { SocialLinks } from '../ui/SocialIcon';
import { PRODUCT_SOCIAL_LINKS } from '../../config/social';

interface FooterLink {
  readonly labelKey: keyof Messages['footer'];
  readonly to: AppPath;
}

const FOOTER_LINKS: readonly FooterLink[] = [
  { labelKey: 'docs', to: PATHS.docs },
  { labelKey: 'privacy', to: PATHS.privacy },
  { labelKey: 'terms', to: PATHS.terms },
];

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { m } = useI18n();

  return (
    <footer className="border-t border-line py-12 px-6 bg-canvas">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 text-xs text-dim">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Logo size="sm" />
          <span aria-hidden>·</span>
          <span>
            © {CURRENT_YEAR} {BRAND.name}. {m.footer.rights}
          </span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="hover:text-ink transition-colors">
              {m.footer[link.labelKey]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="sr-only">{m.footer.followUs}</span>
          <SocialLinks links={PRODUCT_SOCIAL_LINKS} size="sm" />
        </div>
      </div>
    </footer>
  );
}
