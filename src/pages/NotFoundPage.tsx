import { Link } from 'react-router-dom';
import { PATHS } from '../routes/paths';
import { useI18n } from '../i18n/I18nProvider';
import { usePageTitle } from '../hooks/usePageTitle';

export function NotFoundPage() {
  const { m } = useI18n();
  usePageTitle(m.pageTitles.notFound);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-32 text-center">
      <span className="font-mono text-5xl font-bold text-accent">404</span>
      <h1 className="text-xl font-bold text-ink">{m.notFound.title}</h1>
      <p className="text-sm text-muted">{m.notFound.text}</p>
      <Link to={PATHS.home} className="btn-primary mt-2">
        {m.notFound.home}
      </Link>
    </div>
  );
}
