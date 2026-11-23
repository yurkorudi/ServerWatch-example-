import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PATHS } from '../routes/paths';
import { Sidebar } from '../components/common/Sidebar';
import { AppHeader } from '../components/common/AppHeader';
import { DashboardView } from '../components/dashboard/DashboardView';
import { ServerListView } from '../components/servers/ServerListView';
import { AddServerModal } from '../components/servers/AddServerModal';
import { ServerDetailModal } from '../components/servers/ServerDetailModal';
import { ProjectListView } from '../components/projects/ProjectListView';
import { NewProjectModal } from '../components/projects/NewProjectModal';
import { DeploymentsView } from '../components/deployments/DeploymentsView';
import { NotificationsView } from '../components/notifications/NotificationsView';
import { BillingView } from '../components/billing/BillingView';
import { VPSMarketplaceView } from '../components/marketplace/VPSMarketplaceView';
import { SettingsView } from '../components/settings/SettingsView';
import { AuthModal } from '../components/auth/AuthModal';

/**
 * Dashboard shell (owned by the dashboard team).
 * Inner screens still switch via `activeView` from AppContext.
 */
export function WorkspaceLayout() {
  const { activeView, setActiveView } = useApp();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // The dashboard leaves to the public site by setting `activeView = 'landing'`
  // (sidebar logo / logout). Translate that into a real route change.
  useEffect(() => {
    if (activeView !== 'landing') return;
    setActiveView('dashboard');
    navigate(PATHS.home);
  }, [activeView, setActiveView, navigate]);

  return (
    <div className="flex h-screen w-full bg-canvas text-ink overflow-hidden">
      <Sidebar mobileOpen={mobileMenuOpen} setMobileOpen={setMobileMenuOpen} />

      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        <AppHeader onMenuClick={() => setMobileMenuOpen(true)} />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {activeView === 'dashboard' && <DashboardView />}
          {activeView === 'servers' && <ServerListView />}
          {activeView === 'projects' && <ProjectListView />}
          {activeView === 'deployments' && <DeploymentsView />}
          {activeView === 'notifications' && <NotificationsView />}
          {activeView === 'billing' && <BillingView />}
          {activeView === 'marketplace' && <VPSMarketplaceView />}
          {activeView === 'settings' && <SettingsView />}
        </main>
      </div>

      <AuthModal />
      <AddServerModal />
      <NewProjectModal />
      <ServerDetailModal />
    </div>
  );
}
