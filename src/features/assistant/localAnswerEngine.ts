import { getKnowledgeEntry, KNOWLEDGE_COPY, KNOWLEDGE_ENTRY_IDS, type KnowledgeEntryId } from '../../content/knowledge-base';
import { LOCALES, type Locale } from '../../i18n/locales';
import { MESSAGES } from '../../i18n/messages';
import { PATHS } from '../../routes/paths';
import type { AnswerEngine, AssistantReply } from './assistant.types';

const PHRASE_WEIGHT = 2;
const WORD_WEIGHT = 1;
const MIN_SCORE = 1;

const GREETING_STEMS = ['привіт', 'вітаю', 'добр', 'hello', 'hi', 'hey', 'good'] as const;

/** Lower-case, drop apostrophes and punctuation, collapse spaces. */
function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’ʼ`]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function scoreKeywords(keywords: readonly string[], normalizedText: string, words: readonly string[]): number {
  return keywords.reduce((score, rawKeyword) => {
    const keyword = normalize(rawKeyword);
    if (keyword.includes(' ')) {
      return normalizedText.includes(keyword) ? score + PHRASE_WEIGHT : score;
    }
    return words.some((word) => word.startsWith(keyword)) ? score + WORD_WEIGHT : score;
  }, 0);
}

/**
 * Keywords of every language are checked, so a question typed in Ukrainian
 * still matches while the site is in English (the answer uses the site language).
 */
function findBestEntryId(question: string): KnowledgeEntryId | null {
  const normalizedText = normalize(question);
  const words = normalizedText.split(' ');

  let best: { id: KnowledgeEntryId; score: number } | null = null;
  for (const id of KNOWLEDGE_ENTRY_IDS) {
    const score = Math.max(...LOCALES.map((locale) => scoreKeywords(KNOWLEDGE_COPY[locale][id].keywords, normalizedText, words)));
    if (score >= MIN_SCORE && (!best || score > best.score)) {
      best = { id, score };
    }
  }
  return best?.id ?? null;
}

function isGreeting(question: string): boolean {
  const words = normalize(question).split(' ');
  return words.some((word) => GREETING_STEMS.some((stem) => word.startsWith(stem)));
}

/** Pure, synchronous core — easy to unit-test. */
export function answerFromKnowledgeBase(question: string, locale: Locale): AssistantReply {
  const t = MESSAGES[locale].assistant;

  const id = findBestEntryId(question);
  if (id) {
    const entry = getKnowledgeEntry(id, locale, t.learnMore);
    return { text: entry.answer, link: entry.link };
  }
  if (isGreeting(question)) return { text: t.greeting };
  return { text: t.fallback, link: { label: t.fallbackLink, to: PATHS.docs } };
}

export const localAnswerEngine: AnswerEngine = async (question, locale) => answerFromKnowledgeBase(question, locale);
