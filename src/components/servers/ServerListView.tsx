import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ServerItem } from '../../types';
import {
  Server,
  Plus,
  Search,
  Filter,
  LayoutGrid,
  List,
  RotateCw,
  ExternalLink,
  Cpu,
  Database,
  HardDrive,
  MoreVertical,
  CheckCircle2,
  AlertTriangle,
  Globe,
  Trash2,
} from 'lucide-react';

export const ServerListView: React.FC = () => {
  const {
    servers,
    setAddServerModalOpen,
    setSelectedServerForDetail,
    restartServer,
    removeServer,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'online' | 'warning' | 'offline'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const filteredServers = servers.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.ip.includes(searchQuery) ||
      s.region.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Підключені сервери (My Servers)
          </h1>
          <p className="text-xs sm:text-sm text-[#9eada4] mt-1">
            Керуйте виділеними серверами, VPS та моніторте навантаження інфраструктури
          </p>
        </div>

        <button
          onClick={() => setAddServerModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer self-start sm:self-auto shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Server</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-3 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#63736a] absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Пошук за назвою, IP або регіоном..."
            className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-[#63736a] focus:outline-none"
          />
        </div>

        {/* Filter buttons & view toggle */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1 bg-[#0d120f] border border-[#232f27] rounded-lg p-0.5 text-xs">
            {(['all', 'online', 'warning', 'offline'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1 rounded capitalize font-medium transition-colors ${
                  statusFilter === st
                    ? 'bg-[#20b76a] text-black font-semibold'
                    : 'text-[#9eada4] hover:text-white'
                }`}
              >
                {st === 'all' ? 'Всі' : st}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 bg-[#0d120f] border border-[#232f27] rounded-lg p-0.5 text-xs">
            <button
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'grid' ? 'bg-[#1b231e] text-white' : 'text-[#63736a] hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              aria-label="Table view"
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'table' ? 'bg-[#1b231e] text-white' : 'text-[#63736a] hover:text-white'
              }`}
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Servers Presentation */}
      {filteredServers.length === 0 ? (
        <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-10 text-center space-y-3">
          <Server className="w-10 h-10 text-[#63736a] mx-auto" />
          <h3 className="text-sm font-semibold text-white">Серверів не знайдено</h3>
          <p className="text-xs text-[#9eada4] max-w-sm mx-auto">
            Немає серверів, що відповідають вибраним фільтрам пошуку або статусу.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setStatusFilter('all');
            }}
            className="px-3.5 py-1.5 text-xs font-medium text-white bg-[#1b231e] hover:bg-[#232f27] rounded-lg transition-colors"
          >
            Скинути фільтри
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        /* GRID VIEW */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredServers.map((server) => (
            <div
              key={server.id}
              className="bg-[#151b17] border border-[#232f27] hover:border-[#20b76a]/40 rounded-xl p-5 flex flex-col justify-between transition-colors space-y-4"
            >
              {/* Card Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0d120f] border border-[#232f27] flex items-center justify-center text-[#20b76a] shrink-0">
                    <Server className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-white font-mono">{server.name}</h3>
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.2 rounded capitalize ${
                          server.status === 'online'
                            ? 'bg-[#20b76a]/10 text-[#20b76a]'
                            : server.status === 'warning'
                            ? 'bg-amber-400/10 text-amber-400'
                            : 'bg-red-400/10 text-red-400'
                        }`}
                      >
                        {server.status}
                      </span>
                    </div>
                    <div className="text-xs text-[#9eada4] font-mono tabular-nums mt-0.5">
                      {server.ip} · {server.region}
                    </div>
                  </div>
                </div>

                <div className="text-right text-xs font-mono">
                  <span className="text-[#20b76a] font-medium">{server.uptimeDays}d uptime</span>
                  <div className="text-[10px] text-[#63736a]">{server.provider}</div>
                </div>
              </div>

              {/* Resource Usage Bars */}
              <div className="grid grid-cols-3 gap-2 py-2 px-3 bg-[#0d120f] border border-[#232f27] rounded-lg text-xs font-mono">
                <div>
                  <div className="flex justify-between text-[11px] text-[#9eada4] mb-1">
                    <span>CPU</span>
                    <span className="text-white tabular-nums">{server.cpuUsage}%</span>
                  </div>
                  <div className="h-1 bg-[#151b17] rounded-full overflow-hidden">
                    <div
                      className={`h-full ${server.cpuUsage > 80 ? 'bg-amber-400' : 'bg-[#20b76a]'}`}
                      style={{ width: `${server.cpuUsage}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-[#9eada4] mb-1">
                    <span>RAM</span>
                    <span className="text-white tabular-nums">{server.ramUsage}%</span>
                  </div>
                  <div className="h-1 bg-[#151b17] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-sky-400"
                      style={{ width: `${server.ramUsage}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-[#9eada4] mb-1">
                    <span>Disk</span>
                    <span className="text-white tabular-nums">{server.diskUsage}%</span>
                  </div>
                  <div className="h-1 bg-[#151b17] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-400"
                      style={{ width: `${server.diskUsage}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Specs & Actions */}
              <div className="flex items-center justify-between text-xs pt-1 border-t border-[#232f27]/80">
                <span className="text-[#63736a] text-[11px] truncate max-w-[180px]">
                  {server.os.split(' ')[0]} {server.os.split(' ')[1]}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => restartServer(server.id)}
                    title="Перезавантажити сервер"
                    className="p-1.5 text-[#9eada4] hover:text-white hover:bg-[#1b231e] rounded transition-colors"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setSelectedServerForDetail(server)}
                    className="px-2.5 py-1 text-xs font-medium text-[#20b76a] hover:text-white bg-[#20b76a]/10 hover:bg-[#20b76a]/20 border border-[#20b76a]/30 rounded transition-colors cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* TABLE VIEW */
        <div className="bg-[#151b17] border border-[#232f27] rounded-xl overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0d120f] border-b border-[#232f27] text-[#63736a] uppercase font-mono text-[10px]">
              <tr>
                <th className="py-3 px-4">Сервер / Hostname</th>
                <th className="py-3 px-4">IP-адреса</th>
                <th className="py-3 px-4">ОС</th>
                <th className="py-3 px-4 text-right">CPU</th>
                <th className="py-3 px-4 text-right">RAM</th>
                <th className="py-3 px-4 text-right">Disk</th>
                <th className="py-3 px-4 text-right">Uptime</th>
                <th className="py-3 px-4 text-center">Статус</th>
                <th className="py-3 px-4 text-right">Дії</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#232f27] text-[#9eada4] font-mono">
              {filteredServers.map((server) => (
                <tr
                  key={server.id}
                  className="hover:bg-[#1b231e]/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedServerForDetail(server)}
                >
                  <td className="py-3 px-4 text-white font-semibold">
                    {server.name}
                    <div className="text-[10px] text-[#63736a] font-sans font-normal">
                      {server.region}
                    </div>
                  </td>
                  <td className="py-3 px-4 tabular-nums">{server.ip}</td>
                  <td className="py-3 px-4 font-sans text-xs">{server.os.split(' ')[0]}</td>
                  <td className="py-3 px-4 text-right tabular-nums text-white">
                    {server.cpuUsage}%
                  </td>
                  <td className="py-3 px-4 text-right tabular-nums text-white">
                    {server.ramUsage}%
                  </td>
                  <td className="py-3 px-4 text-right tabular-nums text-white">
                    {server.diskUsage}%
                  </td>
                  <td className="py-3 px-4 text-right tabular-nums text-[#20b76a]">
                    {server.uptimeDays}d
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-[10px] capitalize ${
                        server.status === 'online'
                          ? 'bg-[#20b76a]/15 text-[#20b76a]'
                          : server.status === 'warning'
                          ? 'bg-amber-400/15 text-amber-400'
                          : 'bg-red-400/15 text-red-400'
                      }`}
                    >
                      {server.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => setSelectedServerForDetail(server)}
                      className="px-2 py-1 text-xs text-[#20b76a] hover:underline"
                    >
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
