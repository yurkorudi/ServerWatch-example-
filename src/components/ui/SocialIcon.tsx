import { Github, Instagram, Linkedin, Send, Twitter, Youtube, type LucideIcon } from 'lucide-react';
import type { SocialLink, SocialNetwork } from '../../config/social';

const ICONS: Readonly<Record<SocialNetwork, LucideIcon>> = {
  telegram: Send,
  github: Github,
  instagram: Instagram,
  linkedin: Linkedin,
  x: Twitter,
  youtube: Youtube,
};

interface SocialLinksProps {
  readonly links: readonly SocialLink[];
  readonly size?: 'sm' | 'md';
}

export function SocialLinks({ links, size = 'md' }: SocialLinksProps) {
  const box = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';

  return (
    <ul className="flex items-center gap-2">
      {links.map((link) => {
        const Icon = ICONS[link.network];
        return (
          <li key={link.url}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              title={link.label}
              className={`flex ${box} items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-accent/50 hover:text-accent`}
            >
              <Icon className="h-4 w-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
