import type { Localized } from '../locales';
import { en, type Messages } from './en';
import { uk } from './uk';

export type { Messages };

export const MESSAGES: Localized<Messages> = { en, uk };
