import type { KnowledgeLink } from '../../content/knowledge-base';
import type { Locale } from '../../i18n/locales';

export type MessageAuthor = 'user' | 'assistant';

export interface ChatMessage {
  readonly id: number;
  readonly author: MessageAuthor;
  readonly text: string;
  readonly link?: KnowledgeLink;
}

export interface AssistantReply {
  readonly text: string;
  readonly link?: KnowledgeLink;
}

/**
 * Anything that can answer a question in the given language.
 * Today it is a local knowledge-base matcher; later it can be swapped for a
 * server endpoint backed by an LLM without touching the UI.
 * (Never call an LLM API straight from the browser — the API key would leak.)
 */
export type AnswerEngine = (question: string, locale: Locale) => Promise<AssistantReply>;
