import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Send } from 'lucide-react';
import { PATHS } from '../../routes/paths';
import { useI18n } from '../../i18n/I18nProvider';
import { usePageTitle } from '../../hooks/usePageTitle';
import { useCountdown } from '../../hooks/useCountdown';
import { useAuth } from '../../features/auth/AuthProvider';
import { telegramLinkApi } from '../../features/telegram-link/api';
import {
  isValidPin,
  isValidTelegramUsername,
  normalizeTelegramUsername,
  PIN_LENGTH,
} from '../../lib/validation';
import { AuthCard } from '../../components/auth/AuthCard';
import { TextField } from '../../components/ui/TextField';
import { SubmitButton } from '../../components/ui/SubmitButton';
import { Alert } from '../../components/ui/Alert';

type Step =
  | { readonly kind: 'username' }
  | { readonly kind: 'pin'; readonly username: string; readonly debugPin?: string }
  | { readonly kind: 'done'; readonly username: string };

const TOTAL_STEPS = 2;

/**
 * Onboarding step after registration (also reachable from the account page):
 * 1) the user enters a Telegram username → the bot sends a 4-digit PIN;
 * 2) the user types the PIN → the account is linked.
 */
export function LinkTelegramPage() {
  const { m } = useI18n();
  const t = m.telegramLink;
  usePageTitle(m.pageTitles.linkTelegram);

  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const resendTimer = useCountdown();

  const [step, setStep] = useState<Step>({ kind: 'username' });
  const [usernameInput, setUsernameInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [fieldError, setFieldError] = useState<string>();
  const [notice, setNotice] = useState<{ tone: 'error' | 'info'; text: string; botLink?: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const requestPin = async (username: string) => {
    setIsSubmitting(true);
    setNotice(null);
    try {
      const result = await telegramLinkApi.requestPin(username);
      if (result.status === 'start_bot_first') {
        setNotice({ tone: 'info', text: t.startBotFirst, botLink: result.startLink });
        return;
      }
      resendTimer.start(result.resendInSec);
      setPinInput('');
      setStep({ kind: 'pin', username, debugPin: result.debugPin });
    } catch {
      setNotice({ tone: 'error', text: m.auth.errors.network });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUsernameSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!isValidTelegramUsername(usernameInput)) {
      setFieldError(t.usernameInvalid);
      return;
    }
    setFieldError(undefined);
    void requestPin(normalizeTelegramUsername(usernameInput));
  };

  const handlePinSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (step.kind !== 'pin') return;
    if (!isValidPin(pinInput)) {
      setFieldError(t.pinInvalid);
      return;
    }
    setFieldError(undefined);
    setIsSubmitting(true);
    setNotice(null);
    try {
      const result = await telegramLinkApi.verifyPin(step.username, pinInput);
      if (result.ok) {
        await refreshUser();
        setStep({ kind: 'done', username: result.telegramUsername });
        return;
      }
      const text = result.error === 'invalid_pin' ? t.errors.invalid_pin(result.attemptsLeft) : t.errors[result.error];
      setNotice({ tone: 'error', text });
    } catch {
      setNotice({ tone: 'error', text: m.auth.errors.network });
    } finally {
      setIsSubmitting(false);
    }
  };

  const skipLink = (
    <Link to={PATHS.account} className="text-muted hover:text-accent">
      {t.skip}
    </Link>
  );

  if (step.kind === 'done') {
    return (
      <AuthCard title={t.successTitle}>
        <div className="flex justify-center">
          <CheckCircle2 className="h-12 w-12 text-accent" />
        </div>
        <p className="text-center text-sm text-muted">{t.successText(step.username)}</p>
        <button type="button" onClick={() => navigate(PATHS.account)} className="btn-primary w-full justify-center py-2.5">
          {t.toAccount}
        </button>
      </AuthCard>
    );
  }

  const noticeBlock = notice && (
    <Alert tone={notice.tone}>
      {notice.text}
      {notice.botLink && (
        <a
          href={notice.botLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 flex items-center gap-1.5 font-semibold text-telegram hover:underline"
        >
          <Send className="h-3.5 w-3.5" />
          {t.openBot}
        </a>
      )}
    </Alert>
  );

  if (step.kind === 'username') {
    return (
      <AuthCard title={t.title} subtitle={t.subtitle} footer={skipLink}>
        <p className="text-center font-mono text-[11px] uppercase tracking-wider text-accent">{t.step(1, TOTAL_STEPS)}</p>
        <form noValidate onSubmit={handleUsernameSubmit} className="space-y-4">
          {noticeBlock}
          <TextField
            label={t.usernameLabel}
            autoComplete="username"
            autoFocus
            placeholder={t.usernamePlaceholder}
            value={usernameInput}
            onChange={(event) => setUsernameInput(event.target.value)}
            error={fieldError}
            hint={t.usernameHint}
          />
          <SubmitButton isLoading={isSubmitting}>{t.sendPin}</SubmitButton>
        </form>
      </AuthCard>
    );
  }

  return (
    <AuthCard title={t.title} subtitle={t.pinSentTo(step.username)} footer={skipLink}>
      <p className="text-center font-mono text-[11px] uppercase tracking-wider text-accent">{t.step(2, TOTAL_STEPS)}</p>
      <form noValidate onSubmit={(event) => void handlePinSubmit(event)} className="space-y-4">
        {step.debugPin && <Alert tone="info">{t.demoPin(step.debugPin)}</Alert>}
        {noticeBlock}
        <TextField
          label={t.pinLabel}
          inputMode="numeric"
          autoComplete="one-time-code"
          autoFocus
          maxLength={PIN_LENGTH}
          placeholder={'•'.repeat(PIN_LENGTH)}
          value={pinInput}
          onChange={(event) => setPinInput(event.target.value.replace(/\D/g, ''))}
          error={fieldError}
          className="text-center font-mono text-2xl tracking-[0.6em]"
        />
        <SubmitButton isLoading={isSubmitting} disabled={pinInput.length !== PIN_LENGTH}>
          {t.verify}
        </SubmitButton>
      </form>

      <div className="flex items-center justify-between text-xs">
        <button
          type="button"
          onClick={() => {
            setStep({ kind: 'username' });
            setNotice(null);
          }}
          className="text-muted hover:text-ink"
        >
          {t.changeUsername}
        </button>
        <button
          type="button"
          disabled={resendTimer.secondsLeft > 0 || isSubmitting}
          onClick={() => void requestPin(step.username)}
          className="font-semibold text-accent hover:underline disabled:cursor-not-allowed disabled:font-normal disabled:text-dim disabled:no-underline"
        >
          {resendTimer.secondsLeft > 0 ? t.resendIn(resendTimer.secondsLeft) : t.resend}
        </button>
      </div>
    </AuthCard>
  );
}
