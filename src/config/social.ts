import { EXTERNAL_LINKS } from '../routes/paths';

export type SocialNetwork = 'telegram' | 'github' | 'instagram' | 'linkedin' | 'x' | 'youtube';

export interface SocialLink {
  readonly network: SocialNetwork;
  readonly url: string;
  /** Accessible name, e.g. "SerVision on GitHub". */
  readonly label: string;
}

/**
 * Product accounts shown in the footer. Add a network by adding a line —
 * the icon is picked automatically (see components/ui/SocialIcon.tsx).
 */
export const PRODUCT_SOCIAL_LINKS: readonly SocialLink[] = [
  { network: 'telegram', url: EXTERNAL_LINKS.telegramBot, label: 'Telegram' },
  { network: 'github', url: 'https://github.com/LightOrden', label: 'GitHub' },
];
