import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, MessageCircle, Send, X } from 'lucide-react';
import { KNOWLEDGE_COPY, type KnowledgeEntryId } from '../../content/knowledge-base';
import { useI18n } from '../../i18n/I18nProvider';
import type { ChatMessage } from './assistant.types';
import { localAnswerEngine } from './localAnswerEngine';
import { MAX_QUESTION_LENGTH, useAssistant } from './useAssistant';

const SUGGESTED_ENTRY_IDS: readonly KnowledgeEntryId[] = ['plans', 'deploy', 'connect-server', 'telegram'];

function MessageBubble({ message }: { readonly message: Pick<ChatMessage, 'author' | 'text' | 'link'> }) {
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

function TypingIndicator({ label }: { readonly label: string }) {
  return (
    <div className="flex justify-start" aria-label={label}>
      <div className="flex gap-1 rounded-2xl rounded-bl-sm border border-line bg-surface-raised px-3.5 py-3">
        {[0, 150, 300].map((delay) => (
          <span key={delay} className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${delay}ms` }} />
        ))}
      </div>
    </div>
  );
}

export function ChatWidget() {
  const { locale, m } = useI18n();
  const t = m.assistant;

  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const { messages, isTyping, ask } = useAssistant({ engine: localAnswerEngine, locale, errorText: t.error });
  const listRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = SUGGESTED_ENTRY_IDS.map((id) => KNOWLEDGE_COPY[locale][id].question);
  const hasUserMessages = messages.length > 0;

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
        aria-label={t.open}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-black shadow-lg shadow-accent/20 transition-transform hover:scale-105"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    );
  }

  return (
    <section
      role="dialog"
      aria-label={t.title}
      className="fixed bottom-5 right-5 z-50 flex h-[min(560px,calc(100vh-2.5rem))] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-line bg-canvas shadow-2xl"
    >
      <header className="flex items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
            <Bot className="w-4 h-4" />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-ink">{t.title}</h2>
            <p className="text-[11px] text-dim">{t.subtitle}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label={t.close}
          className="rounded-lg p-1.5 text-dim hover:bg-surface-raised hover:text-ink"
        >
          <X className="w-4 h-4" />
        </button>
      </header>

      <div ref={listRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-4">
        <MessageBubble message={{ author: 'assistant', text: t.welcome }} />
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {isTyping && <TypingIndicator label={t.typing} />}

        {!hasUserMessages && (
          <div className="flex flex-col items-start gap-2 pt-1">
            {suggestedQuestions.map((question) => (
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
          placeholder={t.placeholder}
          aria-label={t.placeholder}
          className="flex-1 rounded-lg border border-line bg-surface px-3 py-2 text-xs text-ink placeholder-dim focus:border-accent focus:outline-none"
        />
        <button
          type="submit"
          disabled={!draft.trim() || isTyping}
          aria-label={t.send}
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-black transition-colors hover:bg-accent-hover disabled:opacity-40"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </section>
  );
}
