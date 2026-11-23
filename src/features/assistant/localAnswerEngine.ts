import { KNOWLEDGE_BASE, type KnowledgeEntry } from '../../content/knowledge-base';
import { PATHS } from '../../routes/paths';
import type { AnswerEngine, AssistantReply } from './assistant.types';

const PHRASE_WEIGHT = 2;
const WORD_WEIGHT = 1;
const MIN_SCORE = 1;

const GREETING_STEMS = ['привіт', 'вітаю', 'добр', 'hello', 'hi', 'hey'] as const;

const GREETING_REPLY: AssistantReply = {
  text: 'Привіт! Я асистент ServerWatch. Запитайте про тарифи, деплой з GitHub, підключення сервера чи сповіщення в Telegram.',
};

const FALLBACK_REPLY: AssistantReply = {
  text: 'Не знайшов точної відповіді на це питання. Перегляньте документацію або напишіть у підтримку — @ServerWatchBot чи support@serverwatch.io.',
  link: { label: 'Відкрити документацію', to: PATHS.docs },
};

/** Lower-case, drop apostrophes and punctuation, collapse spaces. */
function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’ʼ`]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function scoreEntry(entry: KnowledgeEntry, normalizedText: string, words: readonly string[]): number {
  return entry.keywords.reduce((score, rawKeyword) => {
    const keyword = normalize(rawKeyword);
    if (keyword.includes(' ')) {
      return normalizedText.includes(keyword) ? score + PHRASE_WEIGHT : score;
    }
    return words.some((word) => word.startsWith(keyword)) ? score + WORD_WEIGHT : score;
  }, 0);
}

function findBestEntry(question: string): KnowledgeEntry | null {
  const normalizedText = normalize(question);
  const words = normalizedText.split(' ');

  let best: { entry: KnowledgeEntry; score: number } | null = null;
  for (const entry of KNOWLEDGE_BASE) {
    const score = scoreEntry(entry, normalizedText, words);
    if (score >= MIN_SCORE && (!best || score > best.score)) {
      best = { entry, score };
    }
  }
  return best?.entry ?? null;
}

function isGreeting(question: string): boolean {
  const words = normalize(question).split(' ');
  return words.some((word) => GREETING_STEMS.some((stem) => word.startsWith(stem)));
}

/** Pure, synchronous core — easy to unit-test. */
export function answerFromKnowledgeBase(question: string): AssistantReply {
  const entry = findBestEntry(question);
  if (entry) return { text: entry.answer, link: entry.link };
  if (isGreeting(question)) return GREETING_REPLY;
  return FALLBACK_REPLY;
}

export const localAnswerEngine: AnswerEngine = async (question) => answerFromKnowledgeBase(question);
