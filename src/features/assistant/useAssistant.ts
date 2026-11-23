import { useCallback, useEffect, useRef, useState } from 'react';
import type { AnswerEngine, AssistantReply, ChatMessage } from './assistant.types';

export const MAX_QUESTION_LENGTH = 300;

/** Small pause so an instant answer does not feel like a glitch. */
const TYPING_DELAY_MS = 400;

const WELCOME_MESSAGE: ChatMessage = {
  id: 0,
  author: 'assistant',
  text: 'Привіт! Я відповім на питання про ServerWatch: тарифи, деплой, сервери, сповіщення. Оберіть питання нижче або напишіть своє.',
};

const ERROR_REPLY: AssistantReply = {
  text: 'Не вдалося отримати відповідь. Спробуйте ще раз трохи пізніше.',
};

const wait =(ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export function useAssistant(engine: AnswerEngine) {
  const [messages, setMessages] = useState<readonly ChatMessage[]>([WELCOME_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);

  const nextId = useRef(WELCOME_MESSAGE.id + 1);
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

      const [reply] = await Promise.all([
        engine(question).catch(() => ERROR_REPLY),
        wait(TYPING_DELAY_MS),
      ]);
      if (!isMounted.current) return;

      setMessages((prev) => [...prev, { id: nextId.current++, author: 'assistant', ...reply }]);
      setIsTyping(false);
    },
    [engine, isTyping],
  );

  return { messages, isTyping, ask };
}
