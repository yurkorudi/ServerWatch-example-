import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Bell,
  Check,
  Trash2,
  Filter,
  Send,
  AlertTriangle,
  Rocket,
  Shield,
  CreditCard,
  Server,
  CheckCircle2,
} from 'lucide-react';

export const NotificationsView: React.FC = () => {
  const {
    notifications,
    servers,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    clearNotifications,
    user,
    setActiveView,
  } = useApp();

  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [serverFilter, setServerFilter] = useState<string>('all');

  const filteredNotifications = notifications.filter((n) => {
    const matchesType = typeFilter === 'all' || n.type === typeFilter;
    const matchesServer = serverFilter === 'all' || n.serverId === serverFilter;
    return matchesType && matchesServer;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'server':
        return <Server className="w-4 h-4 text-amber-400" />;
      case 'deploy':
        return <Rocket className="w-4 h-4 text-[#20b76a]" />;
      case 'security':
        return <Shield className="w-4 h-4 text-sky-400" />;
      case 'billing':
        return <CreditCard className="w-4 h-4 text-purple-400" />;
      default:
        return <Bell className="w-4 h-4 text-[#9eada4]" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Сповіщення системи (Notifications)
          </h1>
          <p className="text-xs sm:text-sm text-[#9eada4] mt-1">
            Історія подій моніторингу, статусів розгортання та сповіщень у Telegram
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {unreadCount > 0 && (
            <button
              onClick={markAllNotificationsAsRead}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#1b231e] hover:bg-[#232f27] border border-[#232f27] rounded-lg transition-colors cursor-pointer"
            >
              <Check className="w-3.5 h-3.5 text-[#20b76a]" />
              <span>Позначити всі як прочитані</span>
            </button>
          )}

          {notifications.length > 0 && (
            <button
              onClick={clearNotifications}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-400 hover:text-white bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 rounded-lg transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Очистити список</span>
            </button>
          )}
        </div>
      </div>

      {/* Telegram status banner */}
      <div className="p-4 bg-[#0d120f] border border-[#232f27] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#29a9eb]/10 border border-[#29a9eb]/30 flex items-center justify-center text-[#29a9eb] shrink-0">
            <Send className="w-4 h-4" />
          </div>
          <div>
            <div className="text-white font-semibold flex items-center gap-2">
              <span>Канал доставки сповіщень: Telegram Bot</span>
              <span className="text-[10px] font-mono text-[#20b76a] bg-[#20b76a]/10 px-1.5 py-0.2 rounded">
                {user.isTelegramLinked ? 'Підключено' : 'Не налаштовано'}
              </span>
            </div>
            <p className="text-[#63736a] text-[11px] mt-0.5">
              {user.isTelegramLinked
                ? `Сповіщення надсилаються в чат @${user.telegramUsername}`
                : 'Підключіть бота, щоб отримувати аварійні сповіщення на телефон у реальному часі'}
            </p>
          </div>
        </div>

        {!user.isTelegramLinked && (
          <button
            onClick={() => setActiveView('settings')}
            className="px-3 py-1.5 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer shrink-0"
          >
            Підключити Telegram
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-3 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Type filter */}
        <div className="flex items-center gap-1 bg-[#0d120f] border border-[#232f27] rounded-lg p-0.5 text-xs overflow-x-auto">
          {[
            { id: 'all', label: 'Всі події' },
            { id: 'server', label: 'Сервери' },
            { id: 'deploy', label: 'Деплої' },
            { id: 'security', label: 'Безпека' },
            { id: 'billing', label: 'Оплата' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTypeFilter(item.id)}
              className={`px-3 py-1 rounded whitespace-nowrap font-medium transition-colors ${
                typeFilter === item.id
                  ? 'bg-[#20b76a] text-black font-semibold'
                  : 'text-[#9eada4] hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Server filter */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#63736a] whitespace-nowrap">Фільтр за сервером:</span>
          <select
            value={serverFilter}
            onChange={(e) => setServerFilter(e.target.value)}
            className="bg-[#0d120f] border border-[#232f27] text-white rounded px-2.5 py-1 text-xs focus:outline-none cursor-pointer"
          >
            <option value="all">Всі сервери</option>
            {servers.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Notifications List */}
      {filteredNotifications.length === 0 ? (
        <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-10 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-[#20b76a] mx-auto" />
          <h3 className="text-sm font-semibold text-white">Немає сповіщень</h3>
          <p className="text-xs text-[#9eada4] max-w-sm mx-auto">
            Жодних нових подій або попереджень за вибраними параметрами фільтрації немає.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredNotifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => markNotificationAsRead(notif.id)}
              className={`p-4 rounded-xl border transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                notif.read
                  ? 'bg-[#151b17] border-[#232f27] text-[#9eada4]'
                  : 'bg-[#151b17] border-[#20b76a]/30 text-white shadow-sm'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-[#0d120f] border border-[#232f27] flex items-center justify-center shrink-0 mt-0.5">
                  {getTypeIcon(notif.type)}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs font-semibold text-white">{notif.title}</h3>
                    {!notif.read && (
                      <span className="w-2 h-2 rounded-full bg-[#20b76a] shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-[#9eada4] mt-0.5 leading-relaxed">
                    {notif.message}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 text-[11px] text-[#63736a] font-mono shrink-0">
                <span>{notif.timestamp}</span>
                {!notif.read && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      markNotificationAsRead(notif.id);
                    }}
                    className="text-[#20b76a] hover:underline"
                  >
                    Позначити
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
