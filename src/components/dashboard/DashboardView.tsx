import React from 'react';
import { useApp } from '../../context/AppContext';
import { ChartWidget } from '../common/ChartWidget';
import {
  Server,
  FolderGit2,
  Rocket,
  Activity,
  Plus,
  ShoppingBag,
  ExternalLink,
  Cpu,
  HardDrive,
  Database,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react';

export const DashboardView: React.FC = () => {
  const {
    servers,
    projects,
    deployments,
    notifications,
    timeRange,
    setTimeRange,
    setActiveView,
    setAddServerModalOpen,
    setNewProjectModalOpen,
    setSelectedServerForDetail,
    setSelectedProjectForDetail,
    setSelectedDeploymentForDetail,
  } = useApp();

  // Aggregate metrics
  const totalServers = servers.length;
  const activeServers = servers.filter((s) => s.status === 'online').length;
  const warningServers = servers.filter((s) => s.status === 'warning').length;

  const totalProjects = projects.length;
  const activeDeploymentsCount = deployments.filter((d) => d.status === 'In Progress').length;

  // Average current usage
  const avgCpu = Math.round(
    servers.reduce((acc, s) => acc + s.cpuUsage, 0) / (servers.length || 1)
  );
  const avgRam = Math.round(
    servers.reduce((acc, s) => acc + s.ramUsage, 0) / (servers.length || 1)
  );
  const avgDisk = Math.round(
    servers.reduce((acc, s) => acc + s.diskUsage, 0) / (servers.length || 1)
  );
  const totalNetwork = servers
    .reduce((acc, s) => acc + s.networkTrafficMb, 0)
    .toFixed(1);

  // Consolidated time series for aggregate telemetry
  const primaryServer = servers[0] || null;
  const telemetryData = primaryServer
    ? primaryServer.metricsHistory[timeRange]
    : [];

  return (
    <div className="space-y-6">
      {/* Top Banner: Status & Quick Actions */}
      <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#20b76a]">
              Infrastructure Health
            </span>
            <span className="text-[#63736a]">·</span>
            <span className="text-xs text-[#9eada4]">Real-time Prober Active</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Всі ключові сервери працюють у штатному режимі
          </h1>
          <p className="text-xs sm:text-sm text-[#9eada4] mt-1">
            {activeServers} з {totalServers} серверів онлайн. Загальний аптайм за 30 днів становить{' '}
            <span className="font-mono tabular-nums text-white font-semibold">99.98%</span>.
          </p>
        </div>

        {/* Quick Actions Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setAddServerModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1b231e] hover:bg-[#232f27] border border-[#232f27] rounded-lg transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#20b76a]" />
            <span>Add Server</span>
          </button>
          <button
            onClick={() => setNewProjectModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer shadow-sm"
          >
            <Rocket className="w-3.5 h-3.5" />
            <span>New Project</span>
          </button>
          <button
            onClick={() => setActiveView('marketplace')}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#9eada4] hover:text-white bg-[#0f1411] hover:bg-[#1b231e] border border-[#232f27] rounded-lg transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-blue-400" />
            <span>Buy VPS</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Total Servers */}
        <div
          onClick={() => setActiveView('servers')}
          className="bg-[#151b17] border border-[#232f27] hover:border-[#20b76a]/40 rounded-xl p-4 sm:p-5 transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between text-[#9eada4] mb-3">
            <span className="text-xs font-medium">Total Servers</span>
            <Server className="w-4 h-4 group-hover:text-[#20b76a] transition-colors" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-white">
              {totalServers}
            </span>
            <span className="text-xs text-[#20b76a] font-medium font-mono tabular-nums">
              {activeServers} Active
            </span>
          </div>
          <div className="text-[11px] text-[#63736a] mt-2 flex items-center justify-between">
            <span>{warningServers > 0 ? `${warningServers} Warning` : 'All healthy'}</span>
            <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>

        {/* Projects & Deployments */}
        <div
          onClick={() => setActiveView('projects')}
          className="bg-[#151b17] border border-[#232f27] hover:border-[#20b76a]/40 rounded-xl p-4 sm:p-5 transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between text-[#9eada4] mb-3">
            <span className="text-xs font-medium">Projects & Apps</span>
            <FolderGit2 className="w-4 h-4 group-hover:text-[#20b76a] transition-colors" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-white">
              {totalProjects}
            </span>
            <span className="text-xs text-[#20b76a] font-medium font-mono tabular-nums">
              {activeDeploymentsCount > 0 ? `${activeDeploymentsCount} Deploying` : 'Synced'}
            </span>
          </div>
          <div className="text-[11px] text-[#63736a] mt-2 flex items-center justify-between">
            <span>Automated CI/CD active</span>
            <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>

        {/* Average CPU Usage */}
        <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-[#9eada4] mb-3">
            <span className="text-xs font-medium">Average CPU Load</span>
            <Cpu className="w-4 h-4 text-[#20b76a]" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-white">
              {avgCpu}%
            </span>
            <span className="text-xs text-[#9eada4]">across cluster</span>
          </div>
          <div className="w-full bg-[#080a09] rounded-full h-1.5 mt-3 overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                avgCpu > 80 ? 'bg-amber-400' : 'bg-[#20b76a]'
              }`}
              style={{ width: `${Math.min(100, avgCpu)}%` }}
            />
          </div>
        </div>

        {/* Memory & Storage */}
        <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-[#9eada4] mb-3">
            <span className="text-xs font-medium">RAM / Disk Usage</span>
            <Database className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-white">
              {avgRam}%
            </span>
            <span className="text-xs text-[#63736a] font-mono tabular-nums">
              / {avgDisk}% Disk
            </span>
          </div>
          <div className="text-[11px] text-[#63736a] mt-2">
            Traffic In/Out: <span className="text-white font-mono">{totalNetwork} MB</span>
          </div>
        </div>
      </div>

      {/* Interactive Charts Section (CPU & RAM / Network) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartWidget
          title="Cluster CPU Usage"
          subtitle="Використання процесорних ядер у реальному часі"
          data={telemetryData}
          metricKey="cpu"
          unit="%"
          color="#20b76a"
          timeRange={timeRange}
          onTimeRangeChange={setTimeRange}
          height={160}
        />
        <ChartWidget
          title="Cluster RAM & Cache"
          subtitle="Використання оперативної пам'яті та буферів"
          data={telemetryData}
          metricKey="ram"
          unit="%"
          color="#38bdf8"
          timeRange={timeRange}
          onTimeRangeChange={setTimeRange}
          height={160}
        />
      </div>

      {/* 2-Column Section: Server Status Overview + Recent Deployments */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Servers Glance (7 cols) */}
        <div className="lg:col-span-7 bg-[#151b17] border border-[#232f27] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-white">
                Підключені сервери (My Servers)
              </h2>
              <p className="text-xs text-[#63736a]">
                Статус з'єднання, системні ресурси та IP-адреси
              </p>
            </div>
            <button
              onClick={() => setActiveView('servers')}
              className="text-xs font-medium text-[#20b76a] hover:underline cursor-pointer"
            >
              Всі сервери ({servers.length}) →
            </button>
          </div>

          <div className="space-y-2.5">
            {servers.slice(0, 4).map((server) => (
              <div
                key={server.id}
                onClick={() => setSelectedServerForDetail(server)}
                className="p-3 bg-[#0d120f] border border-[#232f27] hover:border-[#20b76a]/40 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full shrink-0">
                    <span
                      className={`block w-2.5 h-2.5 rounded-full ${
                        server.status === 'online'
                          ? 'bg-[#20b76a]'
                          : server.status === 'warning'
                          ? 'bg-amber-400'
                          : 'bg-red-400'
                      }`}
                    />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white font-mono flex items-center gap-2">
                      <span>{server.name}</span>
                      <span className="text-[10px] text-[#63736a]">{server.region}</span>
                    </div>
                    <div className="text-[11px] text-[#9eada4] font-mono tabular-nums">
                      {server.ip} · {server.os.split(' ')[0]}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono tabular-nums">
                  <div className="text-right">
                    <div className="text-white font-medium">{server.cpuUsage}% CPU</div>
                    <div className="text-[10px] text-[#63736a]">{server.ramUsage}% RAM</div>
                  </div>
                  <div className="text-right pl-3 border-l border-[#232f27]">
                    <div className="text-[#20b76a]">{server.uptimeDays}d up</div>
                    <div className="text-[10px] text-[#9eada4]">{server.provider}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Deployments & Activity (5 cols) */}
        <div className="lg:col-span-5 bg-[#151b17] border border-[#232f27] rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-semibold text-white">
                  Останні деплої (Recent Deployments)
                </h2>
                <p className="text-xs text-[#63736a]">
                  Автоматичні збірки з GitHub репозиторіїв
                </p>
              </div>
              <button
                onClick={() => setActiveView('deployments')}
                className="text-xs font-medium text-[#20b76a] hover:underline cursor-pointer"
              >
                Історія →
              </button>
            </div>

            <div className="space-y-3">
              {deployments.slice(0, 4).map((dep) => (
                <div
                  key={dep.id}
                  onClick={() => setSelectedDeploymentForDetail(dep)}
                  className="p-3 bg-[#0d120f] border border-[#232f27] hover:border-[#20b76a]/40 rounded-lg flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div className="truncate">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-white truncate">
                        {dep.projectName}
                      </span>
                      <span className="text-[10px] font-mono text-[#20b76a] bg-[#20b76a]/10 px-1.5 py-0.5 rounded">
                        {dep.branch}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#63736a] truncate mt-0.5 font-mono">
                      #{dep.commitSha} · {dep.commitMessage}
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span
                      className={`text-[11px] font-medium px-2 py-0.5 rounded ${
                        dep.status === 'Success'
                          ? 'text-[#20b76a] bg-[#20b76a]/10'
                          : dep.status === 'In Progress'
                          ? 'text-amber-400 bg-amber-400/10'
                          : 'text-red-400 bg-red-400/10'
                      }`}
                    >
                      {dep.status}
                    </span>
                    <div className="text-[10px] text-[#63736a] mt-1">{dep.startedAt}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Telegram Notification preview */}
          <div className="mt-4 pt-3 border-t border-[#232f27] flex items-center justify-between text-xs text-[#9eada4]">
            <span className="truncate">
              {notifications[0]?.title || 'Усі сповіщення опрацьовано'}
            </span>
            <button
              onClick={() => setActiveView('notifications')}
              className="text-[#20b76a] hover:underline ml-2 shrink-0 cursor-pointer"
            >
              Сповіщення
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
