import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { MailCheck } from 'lucide-react';
import { PATHS } from '../../routes/paths';
import { useI18n } from '../../i18n/I18nProvider';
import { usePageTitle } from '../../hooks/usePageTitle';
import { authApi } from '../../features/auth/api';
import { authErrorMessage } from '../../features/auth/authErrorMessage';
import { isValidEmail } from '../../lib/validation';
import { AuthCard } from '../../components/auth/AuthCard';
import { TextField } from '../../components/ui/TextField';
import { SubmitButton } from '../../components/ui/SubmitButton';
import { Alert } from '../../components/ui/Alert';

export function ResetPasswordPage() {
  const { m } = useI18n();
  const t = m.auth;
  usePageTitle(m.pageTitles.resetPassword);

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string>();
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setEmailError(t.errors.emailInvalid);
      return;
    }
    setEmailError(undefined);
    setIsSubmitting(true);
    setFormError(null);
    try {
      await authApi.requestPasswordReset(email.trim());
      setSentTo(email.trim());
    } catch (error) {
      setFormError(authErrorMessage(error, m));
    } finally {
      setIsSubmitting(false);
    }
  };

  const backToLogin = (
    <Link to={PATHS.login} className="font-semibold text-accent hover:underline">
      {t.reset.backToLogin}
    </Link>
  );

  if (sentTo) {
    return (
      <AuthCard title={t.reset.sentTitle} footer={backToLogin}>
        <div className="flex justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent">
            <MailCheck className="h-6 w-6" />
          </span>
        </div>
        <p className="text-center text-sm leading-relaxed text-muted">{t.reset.sentText(sentTo)}</p>
        <button
          type="button"
          onClick={() => setSentTo(null)}
          className="w-full rounded-lg border border-line py-2.5 text-xs font-semibold text-ink hover:bg-surface-raised"
        >
          {t.reset.tryAnother}
        </button>
      </AuthCard>
    );
  }

  return (
    <AuthCard title={t.reset.title} subtitle={t.reset.subtitle} footer={backToLogin}>
      <form noValidate onSubmit={(event) => void handleSubmit(event)} className="space-y-4">
        {formError && <Alert tone="error">{formError}</Alert>}
        <TextField
          label={t.email}
          type="email"
          autoComplete="email"
          autoFocus
          placeholder={t.emailPlaceholder}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={emailError}
        />
        <SubmitButton isLoading={isSubmitting}>{t.reset.submit}</SubmitButton>
      </form>
    </AuthCard>
  );
}
