import { Link } from 'react-router-dom';
import { PATHS } from '../routes/paths';
import { usePageTitle } from '../hooks/usePageTitle';

export function NotFoundPage() {
  usePageTitle('Сторінку не знайдено');

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-32 text-center">
      <span className="font-mono text-5xl font-bold text-accent">404</span>
      <h1 className="text-xl font-bold text-ink">Сторінку не знайдено</h1>
      <p className="text-sm text-muted">Можливо, посилання застаріло або містить помилку.</p>
      <Link to={PATHS.home} className="btn-primary mt-2">
        На головну
      </Link>
    </div>
  );
}
