import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, MessageCircle, Send, X } from 'lucide-react';
import { KNOWLEDGE_BASE } from '../../content/knowledge-base';
import type { ChatMessage } from './assistant.types';
import { localAnswerEngine } from './localAnswerEngine';
import { MAX_QUESTION_LENGTH, useAssistant } from './useAssistant';

const SUGGESTED_ENTRY_IDS = ['plans', 'deploy', 'connect-server', 'telegram'] as const;

const SUGGESTED_QUESTIONS: readonly string[] = SUGGESTED_ENTRY_IDS.flatMap((id) => {
  const entry = KNOWLEDGE_BASE.find((item) => item.id === id);
  return entry ? [entry.question] : [];
});

function MessageBubble({ message }: { readonly message: ChatMessage }) {
  const isUser = message.author === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
          isUser ? 'rounded-br-sm bg-accent text-black' : 'rounded-bl-sm border border-line bg-surface-raised text-ink'
        }`}
      >
        {message.text}
        {message.link && (
          <Link
            to={{ pathname: message.link.to, hash: message.link.hash }}
            className="mt-2 flex items-center gap-1 font-semibold text-accent hover:underline"
          >
            {message.link.label}
            <ArrowRight className="w-3 h-3" />
          </Link>
        )}
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex justify-start" aria-label="Асистент друкує">
      <div className="flex gap-1 rounded-2xl rounded-bl-sm border border-line bg-surface-raised px-3.5 py-3">
        {[0, 150, 300].map((delay) => (
          <span key={delay} className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${delay}ms` }} />
        ))}
      </div>
    </div>
  );
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const { messages, isTyping, ask } = useAssistant(localAnswerEngine);
  const listRef = useRef<HTMLDivElement>(null);

  const hasUserMessages = messages.some((message) => message.author === 'user');

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void ask(draft);
    setDraft('');
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Відкрити чат з асистентом"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-black shadow-lg shadow-accent/20 transition-transform hover:scale-105"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    );
  }

  return (
    <section
      role="dialog"
      aria-label="Асистент ServerWatch"
      className="fixed bottom-5 right-5 z-50 flex h-[min(560px,calc(100vh-2.5rem))] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-line bg-canvas shadow-2xl"
    >
      <header className="flex items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
            <Bot className="w-4 h-4" />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-ink">Асистент ServerWatch</h2>
            <p className="text-[11px] text-dim">Відповідає за документацією</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Закрити чат"
          className="rounded-lg p-1.5 text-dim hover:bg-surface-raised hover:text-ink"
        >
          <X className="w-4 h-4" />
        </button>
      </header>

      <div ref={listRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {isTyping && <TypingIndicator />}

        {!hasUserMessages && (
          <div className="flex flex-col items-start gap-2 pt-1">
            {SUGGESTED_QUESTIONS.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => void ask(question)}
                className="rounded-full border border-line px-3 py-1.5 text-left text-[11px] text-muted transition-colors hover:border-accent/50 hover:text-ink"
              >
                {question}
              </button>
            ))}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-line p-3">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          maxLength={MAX_QUESTION_LENGTH}
          placeholder="Ваше питання…"
          aria-label="Ваше питання"
          className="flex-1 rounded-lg border border-line bg-surface px-3 py-2 text-xs text-ink placeholder-dim focus:border-accent focus:outline-none"
        />
        <button
          type="submit"
          disabled={!draft.trim() || isTyping}
          aria-label="Надіслати"
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-black transition-colors hover:bg-accent-hover disabled:opacity-40"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </section>
  );
}
