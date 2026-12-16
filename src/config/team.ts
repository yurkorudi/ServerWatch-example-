import boikoPhoto from '../../profile_img/boiko.jpg';
import pistunPhoto from '../../profile_img/pistun.jpg';
import type { Localized } from '../i18n/locales';
import type { SocialLink } from './social';

export interface TeamMember {
  readonly id: string;
  readonly name: Localized<string>;
  readonly role: Localized<string>;
  readonly photo?: string;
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
    photo: boikoPhoto,
    initials: 'PB',
    links: [{ network: 'telegram', url: 'https://t.me/gruppenfurerr', label: 'Telegram @gruppenfurerr' }],
  },
  {
    id: 'yurii',
    name: { en: 'Yurii Pistun', uk: 'Юрій Пістун' },
    role: { en: 'Backend, dashboard & Telegram bot', uk: 'Бекенд, дашборд і Telegram-бот' },
    photo: pistunPhoto,
    initials: 'YP',
    links: [
      { network: 'telegram', url: 'https://t.me/Yureweo', label: 'Telegram @Yureweo' },
      { network: 'github', url: 'https://github.com/yurkorudi', label: 'GitHub' },
    ],
  },
];
