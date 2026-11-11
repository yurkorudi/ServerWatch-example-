import React from 'react';
import { useApp, ActiveView } from '../../context/AppContext';
import {
  LayoutDashboard,
  Server,
  FolderGit2,
  Rocket,
  Bell,
  CreditCard,
  ShoppingBag,
  Settings,
  Plus,
  Send,
  ExternalLink,
  LogOut,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

interface SidebarProps {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, setMobileOpen }) => {
  const {
    activeView,
    setActiveView,
    notifications,
    user,
    setAddServerModalOpen,
    setNewProjectModalOpen,
    setIsLoggedIn,
  } = useApp();

  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  const navItems: { id: ActiveView; label: string; icon: React.ReactNode; badge?: number }[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'servers',
      label: 'My Servers',
      icon: <Server className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'projects',
      label: 'My Projects',
      icon: <FolderGit2 className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'deployments',
      label: 'Deployments',
      icon: <Rocket className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: <Bell className="w-4 h-4 shrink-0" />,
      badge: unreadNotificationsCount > 0 ? unreadNotificationsCount : undefined,
    },
    {
      id: 'billing',
      label: 'Billing & Plan',
      icon: <CreditCard className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'marketplace',
      label: 'Buy VPS',
      icon: <ShoppingBag className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: <Settings className="w-4 h-4 shrink-0" />,
    },
  ];

  const handleNavClick = (view: ActiveView) => {
    setActiveView(view);
    setMobileOpen(false);
  };

  const content = (
    <div className="flex flex-col h-full bg-[#151b17] border-r border-[#232f27] text-[#f4f6f5] select-none">
      {/* Brand Header */}
      <div className="p-5 border-b border-[#232f27] flex items-center justify-between">
        <button
          onClick={() => handleNavClick('dashboard')}
          className="flex items-center gap-2.5 focus:outline-none group text-left"
        >
          <div className="w-8 h-8 rounded-lg bg-[#080a09] border border-[#232f27] flex items-center justify-center text-[#20b76a] group-hover:border-[#20b76a]/60 transition-colors">
            <Server className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
              <span>ServerWatch</span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 text-[#20b76a] bg-[#20b76a]/10 rounded">
                SaaS
              </span>
            </div>
            <div className="text-[11px] text-[#63736a] truncate max-w-[150px]">
              {user.name}
            </div>
          </div>
        </button>

        <button
          onClick={() => setActiveView('landing')}
          title="Переглянути головну публічну сторінку"
          className="p-1.5 text-[#63736a] hover:text-[#f4f6f5] hover:bg-[#1b231e] rounded-lg transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Quick Actions Strip */}
      <div className="p-3 border-b border-[#232f27]/80 grid grid-cols-2 gap-2">
        <button
          onClick={() => {
            setAddServerModalOpen(true);
            setMobileOpen(false);
          }}
          className="flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-medium text-white bg-[#1b231e] hover:bg-[#232f27] border border-[#232f27] rounded-lg transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 text-[#20b76a]" />
          <span>Add Server</span>
        </button>
        <button
          onClick={() => {
            setNewProjectModalOpen(true);
            setMobileOpen(false);
          }}
          className="flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer"
        >
          <Rocket className="w-3.5 h-3.5" />
          <span>New Project</span>
        </button>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#63736a]">
          Navigation
        </div>
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer text-left ${
                isActive
                  ? 'bg-[#20b76a]/15 text-[#20b76a] border border-[#20b76a]/30'
                  : 'text-[#9eada4] hover:text-white hover:bg-[#1b231e]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={isActive ? 'text-[#20b76a]' : 'text-[#63736a]'}>
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge !== undefined && (
                <span className="font-mono tabular-nums text-[11px] px-1.5 py-0.5 rounded bg-[#20b76a] text-black font-bold">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Telegram & Security Status Badge */}
      <div className="p-3 mx-3 mb-3 bg-[#0d120f] border border-[#232f27] rounded-lg text-xs">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5 text-white font-medium text-[11px]">
            <Send className="w-3 h-3 text-[#29a9eb]" />
            <span>Telegram Bot</span>
          </div>
          <span className="text-[10px] text-[#20b76a] font-mono font-medium">
            {user.isTelegramLinked ? 'Linked' : 'Not linked'}
          </span>
        </div>
        <div className="flex items-center justify-between text-[11px] text-[#63736a]">
          <span>Security 2FA</span>
          <span className={user.twoFactorEnabled ? 'text-[#20b76a]' : 'text-[#9eada4]'}>
            {user.twoFactorEnabled ? 'TOTP Active' : 'Off'}
          </span>
        </div>
      </div>

      {/* User Profile Footer */}
      <div className="p-3 border-t border-[#232f27] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-8 h-8 rounded-full bg-[#1b231e] border border-[#232f27] flex items-center justify-center text-xs font-bold text-white shrink-0">
            {user.name.slice(0, 2).toUpperCase()}
          </div>
          <div className="truncate">
            <div className="text-xs font-semibold text-white truncate">{user.name}</div>
            <div className="text-[10px] text-[#20b76a] capitalize font-mono">
              {user.plan} plan
            </div>
          </div>
        </div>
        <button
          onClick={() => {
            setIsLoggedIn(false);
            setActiveView('landing');
          }}
          title="Вийти з акаунта"
          className="p-1.5 text-[#63736a] hover:text-red-400 hover:bg-[#1b231e] rounded-lg transition-colors shrink-0"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Fixed 260px) */}
      <aside className="hidden lg:block w-64 shrink-0 h-screen sticky top-0 z-30">
        {content}
      </aside>

      {/* Mobile Drawer Backdrop & Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="lg:hidden fixed inset-0 z-50 flex bg-black/80 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] h-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {content}
          </div>
        </div>
      )}
    </>
  );
};
