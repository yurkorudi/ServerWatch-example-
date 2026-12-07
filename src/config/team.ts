import type { Localized } from '../i18n/locales';
import type { SocialLink } from './social';

export interface TeamMember {
  readonly id: string;
  readonly name: Localized<string>;
  readonly role: Localized<string>;
  /** Shown in the avatar circle when there is no photo. */
  readonly initials: string;
  readonly links: readonly SocialLink[];
}

/** Authors of SerVision, shown in the "Team" section of the landing page. */
export const TEAM: readonly TeamMember[] = [
  {
    id: 'pavlo',
    name: { en: 'Pavlo Boiko', uk: 'Павло Бойко' },
    role: { en: 'Frontend & website', uk: 'Фронтенд і сайт' },
    initials: 'PB',
    links: [],
  },
  {
    id: 'yurii',
    name: { en: 'Yurii', uk: 'Юрій' },
    role: { en: 'Backend, dashboard & Telegram bot', uk: 'Бекенд, дашборд і Telegram-бот' },
    initials: 'Y',
    links: [{ network: 'github', url: 'https://github.com/yurkorudi', label: 'GitHub' }],
  },
];
