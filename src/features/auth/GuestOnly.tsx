import { useRef, type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { PATHS } from '../../routes/paths';
import { useAuth } from './AuthProvider';

/**
 * Login / registration pages make no sense for someone who is already signed in.
 * The decision is made once, when the page is opened: signing in *on* the page must not
 * race with the page's own redirect (e.g. registration → Telegram linking step).
 */
export function GuestOnly({ children }: { readonly children: ReactNode }) {
  const { status } = useAuth();
  const wasSignedInOnArrival = useRef<boolean | null>(null);

  if (wasSignedInOnArrival.current === null && status !== 'loading') {
    wasSignedInOnArrival.current = status === 'authenticated';
  }

  if (wasSignedInOnArrival.current) return <Navigate to={PATHS.account} replace />;
  return <>{children}</>;
}
