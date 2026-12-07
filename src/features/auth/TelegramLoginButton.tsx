import { useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { BRAND } from '../../config/brand';
import { EXTERNAL_LINKS } from '../../routes/paths';
import type { TelegramAuthData } from './auth.types';

const WIDGET_SRC = 'https://telegram.org/js/telegram-widget.js?22';
const CALLBACK_NAME = '__servisionOnTelegramAuth';

declare global {
  interface Window {
    [CALLBACK_NAME]?: (data: TelegramAuthData) => void;
  }
}

interface TelegramLoginButtonProps {
  readonly onAuth: (data: TelegramAuthData) => void;
  /** Label of the fallback button shown when telegram.org can't be reached. */
  readonly fallbackLabel: string;
}

/**
 * Official Telegram Login Widget.
 * It works only on the domain set for the bot via @BotFather → /setdomain,
 * so on localhost Telegram shows "Bot domain invalid" — that is expected.
 * The payload must be verified on the server (docs/telegram-login.md).
 */
export function TelegramLoginButton({ onAuth, fallbackLabel }: TelegramLoginButtonProps) {
  const [failedToLoad, setFailedToLoad] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const onAuthRef = useRef(onAuth);
  onAuthRef.current = onAuth;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    window[CALLBACK_NAME] = (data) => onAuthRef.current(data);

    const script = document.createElement('script');
    script.src = WIDGET_SRC;
    script.async = true;
    script.dataset.telegramLogin = BRAND.telegramBotHandle.replace(/^@/, '');
    script.dataset.size = 'large';
    script.dataset.radius = '10';
    script.dataset.requestAccess = 'write';
    script.dataset.onauth = `${CALLBACK_NAME}(user)`;
    script.onerror = () => setFailedToLoad(true);
    container.appendChild(script);

    return () => {
      container.replaceChildren();
      delete window[CALLBACK_NAME];
    };
  }, []);

  if (failedToLoad) {
    return (
      <a
        href={EXTERNAL_LINKS.telegramBot}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-telegram/15 py-2.5 text-sm font-semibold text-telegram hover:bg-telegram/25"
      >
        <Send className="h-4 w-4" />
        {fallbackLabel}
      </a>
    );
  }

  return <div ref={containerRef} className="flex min-h-[40px] justify-center" />;
}
