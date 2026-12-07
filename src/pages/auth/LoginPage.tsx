import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { PATHS } from '../../routes/paths';
import { useI18n } from '../../i18n/I18nProvider';
import { usePageTitle } from '../../hooks/usePageTitle';
import { useAuth } from '../../features/auth/AuthProvider';
import { authErrorMessage } from '../../features/auth/authErrorMessage';
import { TelegramLoginButton } from '../../features/auth/TelegramLoginButton';
import type { TelegramAuthData } from '../../features/auth/auth.types';
import { isValidEmail, isValidPassword, MIN_PASSWORD_LENGTH } from '../../lib/validation';
import { safeNextPath } from '../../lib/safeRedirect';
import { AuthCard } from '../../components/auth/AuthCard';
import { TextField } from '../../components/ui/TextField';
import { SubmitButton } from '../../components/ui/SubmitButton';
import { Alert } from '../../components/ui/Alert';

interface FieldErrors {
  email?: string;
  password?: string;
}

export function LoginPage() {
  const { m } = useI18n();
  const t = m.auth;
  usePageTitle(m.pageTitles.login);

  const { signIn, signInWithTelegram } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const nextPath = safeNextPath(searchParams.get('next'), PATHS.account);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): FieldErrors => ({
    email: isValidEmail(email) ? undefined : t.errors.emailInvalid,
    password: isValidPassword(password) ? undefined : t.errors.passwordShort(MIN_PASSWORD_LENGTH),
  });

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const errors = validate();
    setFieldErrors(errors);
    if (errors.email || errors.password) return;

    setIsSubmitting(true);
    setFormError(null);
    try {
      await signIn({ email: email.trim(), password });
      navigate(nextPath, { replace: true });
    } catch (error) {
      setFormError(authErrorMessage(error, m));
      setIsSubmitting(false);
    }
  };

  const handleTelegramAuth = async (data: TelegramAuthData) => {
    setFormError(null);
    try {
      await signInWithTelegram(data);
      navigate(nextPath, { replace: true });
    } catch (error) {
      setFormError(authErrorMessage(error, m));
    }
  };

  return (
    <AuthCard
      title={t.login.title}
      subtitle={t.login.subtitle}
      footer={
        <>
          {t.login.noAccount}{' '}
          <Link to={PATHS.register} className="font-semibold text-accent hover:underline">
            {t.login.toRegister}
          </Link>
        </>
      }
    >
      <div className="space-y-2">
        <TelegramLoginButton onAuth={(data) => void handleTelegramAuth(data)} fallbackLabel={t.login.telegram} />
        <p className="text-center text-[11px] text-dim">{t.login.telegramNote}</p>
      </div>

      <div className="flex items-center gap-3 text-xs text-dim">
        <span className="h-px flex-1 bg-line" />
        {t.or}
        <span className="h-px flex-1 bg-line" />
      </div>

      <form noValidate onSubmit={(event) => void handleSubmit(event)} className="space-y-4">
        {formError && <Alert tone="error">{formError}</Alert>}
        <TextField
          label={t.email}
          type="email"
          autoComplete="email"
          placeholder={t.emailPlaceholder}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={fieldErrors.email}
        />
        <div className="space-y-1.5">
          <TextField
            label={t.password}
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            error={fieldErrors.password}
          />
          <div className="text-right">
            <Link to={PATHS.resetPassword} className="text-xs text-muted hover:text-accent">
              {t.login.forgot}
            </Link>
          </div>
        </div>
        <SubmitButton isLoading={isSubmitting}>{t.login.submit}</SubmitButton>
      </form>
    </AuthCard>
  );
}
