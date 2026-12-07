import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PATHS } from '../../routes/paths';
import { useI18n } from '../../i18n/I18nProvider';
import { usePageTitle } from '../../hooks/usePageTitle';
import { useAuth } from '../../features/auth/AuthProvider';
import { authErrorMessage } from '../../features/auth/authErrorMessage';
import { isValidEmail, isValidPassword, MAX_NAME_LENGTH, MIN_PASSWORD_LENGTH } from '../../lib/validation';
import { AuthCard } from '../../components/auth/AuthCard';
import { TextField } from '../../components/ui/TextField';
import { SubmitButton } from '../../components/ui/SubmitButton';
import { Alert } from '../../components/ui/Alert';

interface FieldErrors {
  name?: string;
  email?: string;
  password?: string;
  terms?: string;
}

const hasErrors = (errors: FieldErrors) => Object.values(errors).some(Boolean);

export function RegisterPage() {
  const { m } = useI18n();
  const t = m.auth;
  usePageTitle(m.pageTitles.register);

  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): FieldErrors => ({
    name: name.trim() ? undefined : t.errors.nameRequired,
    email: isValidEmail(email) ? undefined : t.errors.emailInvalid,
    password: isValidPassword(password) ? undefined : t.errors.passwordShort(MIN_PASSWORD_LENGTH),
    terms: acceptedTerms ? undefined : t.errors.termsRequired,
  });

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const errors = validate();
    setFieldErrors(errors);
    if (hasErrors(errors)) return;

    setIsSubmitting(true);
    setFormError(null);
    try {
      await signUp({ name: name.trim(), email: email.trim(), password });
      // Step 2 of onboarding: link Telegram for alerts.
      navigate(PATHS.linkTelegram, { replace: true });
    } catch (error) {
      setFormError(authErrorMessage(error, m));
      setIsSubmitting(false);
    }
  };

  return (
    <AuthCard
      title={t.register.title}
      subtitle={t.register.subtitle}
      footer={
        <>
          {t.register.hasAccount}{' '}
          <Link to={PATHS.login} className="font-semibold text-accent hover:underline">
            {t.register.toLogin}
          </Link>
        </>
      }
    >
      <form noValidate onSubmit={(event) => void handleSubmit(event)} className="space-y-4">
        {formError && <Alert tone="error">{formError}</Alert>}
        <TextField
          label={t.name}
          autoComplete="name"
          maxLength={MAX_NAME_LENGTH}
          placeholder={t.namePlaceholder}
          value={name}
          onChange={(event) => setName(event.target.value)}
          error={fieldErrors.name}
        />
        <TextField
          label={t.email}
          type="email"
          autoComplete="email"
          placeholder={t.emailPlaceholder}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={fieldErrors.email}
        />
        <TextField
          label={t.password}
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={fieldErrors.password}
          hint={t.passwordHint(MIN_PASSWORD_LENGTH)}
        />

        <div className="space-y-1.5">
          <label className="flex items-start gap-2.5 text-xs leading-relaxed text-muted">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => setAcceptedTerms(event.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-accent"
            />
            <span>
              {t.register.termsPrefix}{' '}
              <Link to={PATHS.terms} target="_blank" className="text-accent hover:underline">
                {t.register.termsLink}
              </Link>{' '}
              {t.register.termsAnd}{' '}
              <Link to={PATHS.privacy} target="_blank" className="text-accent hover:underline">
                {t.register.privacyLink}
              </Link>
            </span>
          </label>
          {fieldErrors.terms && <p className="text-xs text-red-400">{fieldErrors.terms}</p>}
        </div>

        <SubmitButton isLoading={isSubmitting}>{t.register.submit}</SubmitButton>
      </form>
    </AuthCard>
  );
}
