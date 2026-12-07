import type { Locale, Localized } from '../../i18n/locales';
import { ENTRY_META, KNOWLEDGE_ENTRY_IDS, type KnowledgeCopy, type KnowledgeEntryId, type KnowledgeLinkTarget } from './entries';
import { knowledgeEn } from './en';
import { knowledgeUk } from './uk';

export type { KnowledgeEntryId, KnowledgeLinkTarget };

/**
 * Single source of answers for the FAQ section and the chat assistant.
 * Edit text in en.ts / uk.ts — both places update automatically.
 */
export const KNOWLEDGE_COPY: Localized<KnowledgeCopy> = { en: knowledgeEn, uk: knowledgeUk };

export interface KnowledgeLink extends KnowledgeLinkTarget {
  readonly label: string;
}

export interface KnowledgeEntry {
  readonly id: KnowledgeEntryId;
  readonly question: string;
  readonly answer: string;
  readonly link?: KnowledgeLink;
}

export function getKnowledgeEntry(id: KnowledgeEntryId, locale: Locale, fallbackLinkLabel: string): KnowledgeEntry {
  const copy = KNOWLEDGE_COPY[locale][id];
  const target = ENTRY_META[id].link;
  return {
    id,
    question: copy.question,
    answer: copy.answer,
    link: target && { ...target, label: copy.linkLabel ?? fallbackLinkLabel },
  };
}

export const FAQ_ENTRY_IDS: readonly KnowledgeEntryId[] = KNOWLEDGE_ENTRY_IDS.filter((id) => ENTRY_META[id].showInFaq);

export { KNOWLEDGE_ENTRY_IDS };
