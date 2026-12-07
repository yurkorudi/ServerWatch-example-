import { PATHS, type AppPath } from '../../routes/paths';
import { useAuth } from './AuthProvider';

/** Where "Get started" buttons lead: registration for guests, the account for signed-in users. */
export function useGetStartedPath(): AppPath {
  const { status } = useAuth();
  return status === 'authenticated' ? PATHS.account : PATHS.register;
}
