import type { Localized } from '../../i18n/locales';
import type { ContentDocument } from '../content.types';
import { docsEn } from './en';
import { docsUk } from './uk';

export const DOCS: Localized<ContentDocument> = { en: docsEn, uk: docsUk };
