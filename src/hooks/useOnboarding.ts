import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PATHS } from '../routes/paths';

/** Navigation helpers shared by every "Get started" / "Go to dashboard" button. */
export function useOnboarding() {
  const navigate = useNavigate();
  const { isLoggedIn, setActiveView, setAuthModalMode, setAuthModalOpen } = useApp();

  const goToDashboard = useCallback(() => {
    setActiveView('dashboard');
    navigate(PATHS.dashboard);
  }, [navigate, setActiveView]);

  const openAuth = useCallback(
    (mode: 'login' | 'register') => {
      setAuthModalMode(mode);
      setAuthModalOpen(true);
    },
    [setAuthModalMode, setAuthModalOpen],
  );

  /** Logged in → dashboard, otherwise → registration modal. */
  const startOnboarding = useCallback(() => {
    if (isLoggedIn) goToDashboard();
    else openAuth('register');
  }, [isLoggedIn, goToDashboard, openAuth]);

  return { isLoggedIn, goToDashboard, openAuth, startOnboarding };
}
