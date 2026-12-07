import { Link } from 'react-router-dom';
import { ArrowRight, UserRound } from 'lucide-react';
import { EXTERNAL_LINKS, LANDING_SECTIONS, PATHS, type LandingSection } from '../../routes/paths';
import { useI18n } from '../../i18n/I18nProvider';
import type { Messages } from '../../i18n/messages';
import { Logo } from '../ui/Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useAuth } from '../../features/auth/AuthProvider';

interface NavItem {
  readonly labelKey: keyof Messages['nav'];
  readonly section: LandingSection;
}

const NAV_ITEMS: readonly NavItem[] = [
  { labelKey: 'features', section: LANDING_SECTIONS.features },
  { labelKey: 'technologies', section: LANDING_SECTIONS.technologies },
  { labelKey: 'workflow', section: LANDING_SECTIONS.workflow },
  { labelKey: 'pricing', section: LANDING_SECTIONS.pricing },
  { labelKey: 'faq', section: LANDING_SECTIONS.faq },
  { labelKey: 'team', section: LANDING_SECTIONS.team },
];

function AccountActions() {
  const { m } = useI18n();
  const { status } = useAuth();

  if (status === 'loading') return null;

  if (status === 'anonymous') {
    return (
      <>
        <Link to={PATHS.login} className="btn-ghost hidden sm:inline-flex">
          {m.auth.signIn}
        </Link>
        <Link to={PATHS.register} className="btn-primary">
          {m.auth.signUp}
        </Link>
      </>
    );
  }

  return (
    <>
      <Link to={PATHS.account} className="btn-ghost inline-flex items-center gap-1.5">
        <UserRound className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">{m.auth.account}</span>
      </Link>
      <a href={EXTERNAL_LINKS.dashboard} className="btn-primary hidden sm:inline-flex">
        <span>{m.nav.dashboard}</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </a>
    </>
  );
}

export function Navbar() {
  const { m } = useI18n();

  return (
    <header className="sticky top-0 z-40 w-full bg-canvas/90 backdrop-blur-md border-b border-line">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 px-6 py-4">
        <Link to={PATHS.home} className="group focus:outline-none">
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-muted">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.section}
              to={{ pathname: PATHS.home, hash: item.section }}
              className="hover:text-ink transition-colors whitespace-nowrap"
            >
              {m.nav[item.labelKey]}
            </Link>
          ))}
          <Link to={PATHS.docs} className="hover:text-ink transition-colors whitespace-nowrap">
            {m.nav.docs}
          </Link>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <LanguageSwitcher />
          <AccountActions />
        </div>
      </div>
    </header>
  );
}
