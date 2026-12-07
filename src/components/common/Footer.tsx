import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
import { EXTERNAL_LINKS, PATHS, type AppPath } from '../../routes/paths';
import { Logo } from '../ui/Logo';
import { BRAND } from '../../config/brand';

interface FooterLink {
  readonly label: string;
  readonly to: AppPath;
}

const FOOTER_LINKS: readonly FooterLink[] = [
  { label: 'Documentation', to: PATHS.docs },
  { label: 'Privacy Policy', to: PATHS.privacy },
  { label: 'Terms of Service', to: PATHS.terms },
];

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-line py-12 px-6 bg-canvas">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-dim">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Logo size="sm" />
          <span aria-hidden>·</span>
          <span>© {CURRENT_YEAR} {BRAND.name}. Всі права захищено.</span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="hover:text-ink transition-colors">
              {link.label}
            </Link>
          ))}
          <a
            href={EXTERNAL_LINKS.telegramBot}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-muted hover:text-telegram transition-colors"
          >
            <Send className="w-3 h-3 text-telegram" />
            <span>Telegram Bot</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
