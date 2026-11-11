import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { LandingPage } from './components/landing/LandingPage';
import { Sidebar } from './components/common/Sidebar';
import { AppHeader } from './components/common/AppHeader';
import { DashboardView } from './components/dashboard/DashboardView';
import { ServerListView } from './components/servers/ServerListView';
import { AddServerModal } from './components/servers/AddServerModal';
import { ServerDetailModal } from './components/servers/ServerDetailModal';
import { ProjectListView } from './components/projects/ProjectListView';
import { NewProjectModal } from './components/projects/NewProjectModal';
import { DeploymentsView } from './components/deployments/DeploymentsView';
import { NotificationsView } from './components/notifications/NotificationsView';
import { BillingView } from './components/billing/BillingView';
import { VPSMarketplaceView } from './components/marketplace/VPSMarketplaceView';
import { SettingsView } from './components/settings/SettingsView';
import { AuthModal } from './components/auth/AuthModal';

const WorkspaceShell: React.FC = () => {
  const { activeView } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // If user navigated to the public landing page
  if (activeView === 'landing') {
    return (
      <>
        <LandingPage />
        <AuthModal />
      </>
    );
  }

  return (
    <div className="flex h-screen w-full bg-[#080a09] text-[#f4f6f5] overflow-hidden">
      {/* Sidebar (Desktop + Mobile drawer) */}
      <Sidebar mobileOpen={mobileMenuOpen} setMobileOpen={setMobileMenuOpen} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        {/* Top Header */}
        <AppHeader onMenuClick={() => setMobileMenuOpen(true)} />

        {/* Scrollable Viewport */}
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

      {/* Global Modals */}
      <AuthModal />
      <AddServerModal />
      <NewProjectModal />
      <ServerDetailModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <WorkspaceShell />
    </AppProvider>
  );
}
