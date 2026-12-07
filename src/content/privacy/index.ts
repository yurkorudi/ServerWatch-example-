import type { Localized } from '../../i18n/locales';
import type { ContentDocument } from '../content.types';
import { privacyEn } from './en';
import { privacyUk } from './uk';

export const PRIVACY: Localized<ContentDocument> = { en: privacyEn, uk: privacyUk };
