import { Route, Routes } from 'react-router-dom';
import { PATHS } from './paths';
import { PublicLayout } from '../layouts/PublicLayout';
import { WorkspaceLayout } from '../layouts/WorkspaceLayout';
import { LandingPage } from '../components/landing/LandingPage';
import { DocsPage } from '../pages/DocsPage';
import { TermsPage } from '../pages/TermsPage';
import { PrivacyPage } from '../pages/PrivacyPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<LandingPage />} />
        <Route path={PATHS.docs} element={<DocsPage />} />
        <Route path={PATHS.terms} element={<TermsPage />} />
        <Route path={PATHS.privacy} element={<PrivacyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route path={`${PATHS.dashboard}/*`} element={<WorkspaceLayout />} />
    </Routes>
  );
}
