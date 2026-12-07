import type { Localized } from '../../i18n/locales';
import type { ContentDocument } from '../content.types';
import { termsEn } from './en';
import { termsUk } from './uk';

export const TERMS: Localized<ContentDocument> = { en: termsEn, uk: termsUk };
