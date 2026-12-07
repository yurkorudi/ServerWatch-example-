import { Route, Routes } from 'react-router-dom';
import { PATHS } from './paths';
import { PublicLayout } from '../layouts/PublicLayout';
import { RequireAuth } from '../features/auth/RequireAuth';
import { GuestOnly } from '../features/auth/GuestOnly';
import { LandingPage } from '../pages/LandingPage';
import { DocsPage } from '../pages/DocsPage';
import { TermsPage } from '../pages/TermsPage';
import { PrivacyPage } from '../pages/PrivacyPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { ResetPasswordPage } from '../pages/auth/ResetPasswordPage';
import { LinkTelegramPage } from '../pages/auth/LinkTelegramPage';
import { AccountPage } from '../pages/account/AccountPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<LandingPage />} />
        <Route path={PATHS.docs} element={<DocsPage />} />
        <Route path={PATHS.terms} element={<TermsPage />} />
        <Route path={PATHS.privacy} element={<PrivacyPage />} />

        <Route path={PATHS.login} element={<GuestOnly><LoginPage /></GuestOnly>} />
        <Route path={PATHS.register} element={<GuestOnly><RegisterPage /></GuestOnly>} />
        <Route path={PATHS.resetPassword} element={<ResetPasswordPage />} />

        <Route path={PATHS.linkTelegram} element={<RequireAuth><LinkTelegramPage /></RequireAuth>} />
        <Route path={PATHS.account} element={<RequireAuth><AccountPage /></RequireAuth>} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
