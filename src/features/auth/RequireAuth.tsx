import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { PATHS } from '../../routes/paths';
import { Spinner } from '../../components/ui/Spinner';
import { useAuth } from './AuthProvider';

/** Renders children for signed-in users, otherwise sends them to the login page and back. */
export function RequireAuth({ children }: { readonly children: ReactNode }) {
  const { status } = useAuth();
  const location = useLocation();

  if (status === 'loading') {
    return (
      <div className="flex flex-1 items-center justify-center py-32">
        <Spinner />
      </div>
    );
  }

  if (status === 'anonymous') {
    const next = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`${PATHS.login}?next=${next}`} replace />;
  }

  return <>{children}</>;
}
