import { useCallback, useEffect, useRef, useState } from 'react';
import type { Locale } from '../../i18n/locales';
import type { AnswerEngine, AssistantReply, ChatMessage } from './assistant.types';

export const MAX_QUESTION_LENGTH = 300;

/** Small pause so an instant answer does not feel like a glitch. */
const TYPING_DELAY_MS = 400;

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

interface UseAssistantOptions {
  readonly engine: AnswerEngine;
  readonly locale: Locale;
  /** Shown when the engine throws. */
  readonly errorText: string;
}

/**
 * Chat state. The welcome message is not stored here — the widget renders it
 * from the dictionary, so it follows a language switch.
 */
export function useAssistant({ engine, locale, errorText }: UseAssistantOptions) {
  const [messages, setMessages] = useState<readonly ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const nextId = useRef(1);
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  const ask = useCallback(
    async (rawQuestion: string) => {
      const question = rawQuestion.trim().slice(0, MAX_QUESTION_LENGTH);
      if (!question || isTyping) return;

      setMessages((prev) => [...prev, { id: nextId.current++, author: 'user', text: question }]);
      setIsTyping(true);

      const errorReply: AssistantReply = { text: errorText };
      const [reply] = await Promise.all([
        engine(question, locale).catch(() => errorReply),
        wait(TYPING_DELAY_MS),
      ]);
      if (!isMounted.current) return;

      setMessages((prev) => [...prev, { id: nextId.current++, author: 'assistant', ...reply }]);
      setIsTyping(false);
    },
    [engine, locale, errorText, isTyping],
  );

  return { messages, isTyping, ask };
}
