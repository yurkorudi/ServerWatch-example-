import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Menu,
  Bell,
  Plus,
  Rocket,
  Shield,
  Send,
  CheckCircle2,
} from 'lucide-react';

interface AppHeaderProps {
  onMenuClick: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ onMenuClick }) => {
  const {
    activeView,
    setActiveView,
    servers,
    notifications,
    user,
    setAddServerModalOpen,
    setNewProjectModalOpen,
    setLiqpayModalOpen,
  } = useApp();

  const unreadCount = notifications.filter((n) => !n.read).length;
  const onlineServers = servers.filter((s) => s.status === 'online').length;

  const breadcrumbs: Record<string, string> = {
    dashboard: 'Dashboard',
    servers: 'My Servers',
    projects: 'My Projects',
    deployments: 'Deployments',
    notifications: 'Notifications',
    billing: 'Billing & Subscription',
    marketplace: 'VPS Marketplace',
    settings: 'Settings',
  };

  return (
    <header className="sticky top-0 z-20 w-full bg-[#080a09]/95 backdrop-blur-md border-b border-[#232f27] px-4 sm:px-6 py-3">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Hamburger (mobile) + Breadcrumbs */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 text-[#9eada4] hover:text-white hover:bg-[#151b17] rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium">
            <span className="text-[#63736a] hidden sm:inline">ServerWatch</span>
            <span className="text-[#63736a] hidden sm:inline">/</span>
            <span className="text-white font-semibold">
              {breadcrumbs[activeView] || 'Workspace'}
            </span>
          </div>

          {/* Quick System Telemetry pill */}
          <div className="hidden md:flex items-center gap-2 pl-4 border-l border-[#232f27] text-xs text-[#9eada4]">
            <span className="flex items-center gap-1.5 text-[#20b76a]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="font-mono tabular-nums font-medium text-white">
                {onlineServers}/{servers.length}
              </span>{' '}
              <span className="text-[#9eada4]">Active Servers</span>
            </span>
            <span className="text-[#232f27]">|</span>
            <span className="font-mono tabular-nums text-white">99.98%</span>
            <span className="text-[#63736a]">Uptime</span>
          </div>
        </div>

        {/* Right: Actions, Notifications, Plan Badge */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Telegram Status indicator button */}
          <button
            onClick={() => setActiveView('settings')}
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
              user.isTelegramLinked
                ? 'bg-[#151b17] border-[#232f27] text-[#9eada4] hover:text-white'
                : 'bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20'
            }`}
          >
            <Send className="w-3 h-3 text-[#29a9eb]" />
            <span>{user.isTelegramLinked ? `@${user.telegramUsername}` : 'Connect Telegram'}</span>
          </button>

          {/* Subscription Tier Badge */}
          <button
            onClick={() => {
              if (user.plan === 'free') {
                setLiqpayModalOpen(true);
              } else {
                setActiveView('billing');
              }
            }}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#151b17] border border-[#232f27] text-xs text-white hover:border-[#20b76a]/40 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#20b76a]" />
            <span className="font-medium capitalize">{user.plan}</span>
            {user.plan === 'free' && (
              <span className="text-[10px] text-[#20b76a] font-semibold underline ml-0.5">
                Upgrade
              </span>
            )}
          </button>

          {/* Notifications Icon Button */}
          <button
            onClick={() => setActiveView('notifications')}
            aria-label="View notifications"
            className="relative p-2 text-[#9eada4] hover:text-white hover:bg-[#151b17] rounded-lg border border-transparent hover:border-[#232f27] transition-colors"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#20b76a]" />
            )}
          </button>

          {/* Quick Add Server & New Project buttons */}
          <button
            onClick={() => setNewProjectModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer whitespace-nowrap shadow-sm"
          >
            <Rocket className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">New Project</span>
            <span className="sm:hidden">New</span>
          </button>
        </div>
      </div>
    </header>
  );
};
