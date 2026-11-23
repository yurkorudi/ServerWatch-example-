import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LANDING_SECTIONS, PATHS, type LandingSection } from '../../routes/paths';
import { useOnboarding } from '../../hooks/useOnboarding';
import { Logo } from '../ui/Logo';

interface NavItem {
  readonly label: string;
  readonly section: LandingSection;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Features', section: LANDING_SECTIONS.features },
  { label: 'Technologies', section: LANDING_SECTIONS.technologies },
  { label: 'How It Works', section: LANDING_SECTIONS.workflow },
  { label: 'Pricing', section: LANDING_SECTIONS.pricing },
  { label: 'FAQ', section: LANDING_SECTIONS.faq },
];

export function Navbar() {
  const { isLoggedIn, goToDashboard, openAuth } = useOnboarding();

  return (
    <header className="sticky top-0 z-40 w-full bg-canvas/90 backdrop-blur-md border-b border-line">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 py-4">
        <Link to={PATHS.home} className="group focus:outline-none">
          <Logo />
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-muted">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.section}
              to={{ pathname: PATHS.home, hash: item.section }}
              className="hover:text-ink transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
          <Link to={PATHS.docs} className="hover:text-ink transition-colors whitespace-nowrap">
            Docs
          </Link>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {isLoggedIn ? (
            <button type="button" onClick={goToDashboard} className="btn-primary">
              <span>Go to Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <>
              <button type="button" onClick={() => openAuth('login')} className="btn-ghost">
                Log In
              </button>
              <button type="button" onClick={() => openAuth('register')} className="btn-primary">
                Get Started
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
