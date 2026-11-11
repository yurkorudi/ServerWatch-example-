import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';
import { DeploymentRecord } from '../../types';
import {
  Rocket,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Terminal,
  GitBranch,
  RotateCw,
  FolderGit2,
  Copy,
} from 'lucide-react';

export const DeploymentsView: React.FC = () => {
  const { deployments, projects, triggerDeployment } = useApp();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedDep, setSelectedDep] = useState<DeploymentRecord | null>(null);
  const [logType, setLogType] = useState<'build' | 'runtime'>('build');
  const [logSearch, setLogSearch] = useState('');

  const filteredDeployments = deployments.filter((d) => {
    const matchesSearch =
      d.projectName.toLowerCase().includes(search.toLowerCase()) ||
      d.commitMessage.toLowerCase().includes(search.toLowerCase()) ||
      d.commitSha.includes(search);
    const matchesStatus = statusFilter === 'all' || d.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeLogs = selectedDep
    ? logType === 'build'
      ? selectedDep.buildLogs
      : selectedDep.runtimeLogs
    : [];

  const searchedLogs = activeLogs.filter((l) =>
    l.toLowerCase().includes(logSearch.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Історія деплоїв (Deployments)
          </h1>
          <p className="text-xs sm:text-sm text-[#9eada4] mt-1">
            Журнал виконання збірок, CI/CD пайплайнів та системні логи додатків
          </p>
        </div>
      </div>

      {/* Search & Status Filters */}
      <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-3 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#63736a] absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Пошук за проєктом, повідомленням комміту або SHA..."
            className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-[#63736a] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1 bg-[#0d120f] border border-[#232f27] rounded-lg p-0.5 text-xs overflow-x-auto">
          {['all', 'Success', 'In Progress', 'Failed'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 rounded font-medium transition-colors ${
                statusFilter === st
                  ? 'bg-[#20b76a] text-black font-semibold'
                  : 'text-[#9eada4] hover:text-white'
              }`}
            >
              {st === 'all' ? 'Всі статуси' : st}
            </button>
          ))}
        </div>
      </div>

      {/* Table of Deployments */}
      <div className="bg-[#151b17] border border-[#232f27] rounded-xl overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#0d120f] border-b border-[#232f27] text-[#63736a] uppercase font-mono text-[10px]">
            <tr>
              <th className="py-3 px-4">Проєкт</th>
              <th className="py-3 px-4">Комміт</th>
              <th className="py-3 px-4">Гілка</th>
              <th className="py-3 px-4">Тригер</th>
              <th className="py-3 px-4 text-center">Статус</th>
              <th className="py-3 px-4 text-right">Тривалість</th>
              <th className="py-3 px-4 text-right">Час запуску</th>
              <th className="py-3 px-4 text-right">Логи</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#232f27] text-[#9eada4] font-mono">
            {filteredDeployments.map((dep) => (
              <tr
                key={dep.id}
                onClick={() => setSelectedDep(dep)}
                className="hover:bg-[#1b231e]/50 transition-colors cursor-pointer"
              >
                <td className="py-3 px-4 text-white font-semibold flex items-center gap-2">
                  <Rocket className="w-3.5 h-3.5 text-[#20b76a]" />
                  <span>{dep.projectName}</span>
                </td>
                <td className="py-3 px-4">
                  <div className="text-white font-semibold">#{dep.commitSha}</div>
                  <div className="text-[11px] text-[#63736a] truncate max-w-xs font-sans">
                    {dep.commitMessage}
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="text-[#20b76a] bg-[#20b76a]/10 px-2 py-0.5 rounded text-[11px]">
                    {dep.branch}
                  </span>
                </td>
                <td className="py-3 px-4 capitalize font-sans">{dep.trigger}</td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                      dep.status === 'Success'
                        ? 'bg-[#20b76a]/15 text-[#20b76a]'
                        : dep.status === 'In Progress'
                        ? 'bg-amber-400/15 text-amber-400'
                        : 'bg-red-400/15 text-red-400'
                    }`}
                  >
                    {dep.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-right tabular-nums text-white">
                  {dep.durationSec}s
                </td>
                <td className="py-3 px-4 text-right tabular-nums text-[#63736a] font-sans">
                  {dep.startedAt}
                </td>
                <td className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => setSelectedDep(dep)}
                    className="px-2.5 py-1 text-xs text-[#20b76a] hover:text-white bg-[#20b76a]/10 hover:bg-[#20b76a]/20 rounded border border-[#20b76a]/30 transition-colors cursor-pointer"
                  >
                    View Logs
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Deployment Detail & Logs Modal */}
      {selectedDep && (
        <Modal
          isOpen={!!selectedDep}
          onClose={() => setSelectedDep(null)}
          title={`Деплой: ${selectedDep.projectName} (#${selectedDep.commitSha})`}
          subtitle={`Гілка ${selectedDep.branch} · ${selectedDep.commitMessage}`}
          maxWidth="3xl"
        >
          <div className="space-y-5">
            {/* Steps Visualizer */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {selectedDep.steps.map((st, i) => (
                <div
                  key={i}
                  className={`p-2.5 rounded-lg border text-xs space-y-1 ${
                    st.status === 'completed'
                      ? 'bg-[#0d120f] border-[#20b76a]/40 text-white'
                      : st.status === 'in_progress'
                      ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                      : st.status === 'failed'
                      ? 'bg-red-500/10 border-red-500/40 text-red-300'
                      : 'bg-[#0d120f] border-[#232f27] text-[#63736a]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span>0{i + 1}</span>
                    {st.status === 'completed' ? (
                      <CheckCircle2 className="w-3 h-3 text-[#20b76a]" />
                    ) : st.status === 'in_progress' ? (
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    ) : null}
                  </div>
                  <div className="font-semibold truncate text-[11px]">{st.name}</div>
                  <div className="text-[10px] font-mono">
                    {st.status === 'completed'
                      ? `${st.durationSec || 6}s`
                      : st.status === 'in_progress'
                      ? 'Running'
                      : 'Waiting'}
                  </div>
                </div>
              ))}
            </div>

            {/* Log Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-1 bg-[#0d120f] border border-[#232f27] rounded-lg p-0.5 text-xs">
                <button
                  onClick={() => setLogType('build')}
                  className={`px-3 py-1 rounded font-medium transition-colors ${
                    logType === 'build' ? 'bg-[#20b76a] text-black font-semibold' : 'text-[#9eada4]'
                  }`}
                >
                  Build Logs ({selectedDep.buildLogs.length})
                </button>
                <button
                  onClick={() => setLogType('runtime')}
                  className={`px-3 py-1 rounded font-medium transition-colors ${
                    logType === 'runtime'
                      ? 'bg-[#20b76a] text-black font-semibold'
                      : 'text-[#9eada4]'
                  }`}
                >
                  Runtime Logs ({selectedDep.runtimeLogs.length})
                </button>
              </div>

              <div className="relative w-full sm:w-60">
                <Search className="w-3.5 h-3.5 text-[#63736a] absolute left-3 top-2" />
                <input
                  type="text"
                  value={logSearch}
                  onChange={(e) => setLogSearch(e.target.value)}
                  placeholder="Пошук у логах..."
                  className="w-full bg-[#0d120f] border border-[#232f27] rounded pl-8 pr-3 py-1 text-xs text-white placeholder-[#63736a] focus:outline-none font-mono"
                />
              </div>
            </div>

            {/* Terminal Window */}
            <div className="bg-[#080a09] border border-[#232f27] rounded-xl p-4 font-mono text-xs text-[#9eada4] h-80 overflow-y-auto space-y-1">
              {searchedLogs.length === 0 ? (
                <div className="text-center py-10 text-[#63736a]">
                  Логи за цим фільтром порожні
                </div>
              ) : (
                searchedLogs.map((line, idx) => (
                  <div
                    key={idx}
                    className={`leading-relaxed ${
                      line.includes('ERROR') || line.includes('failed')
                        ? 'text-red-400 font-semibold'
                        : line.includes('Success') || line.includes('✓') || line.includes('🟢')
                        ? 'text-[#20b76a]'
                        : line.includes('Step')
                        ? 'text-sky-300'
                        : ''
                    }`}
                  >
                    {line}
                  </div>
                ))
              )}
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-[#232f27]">
              <button
                onClick={() => {
                  triggerDeployment(selectedDep.projectId, 'redeploy');
                  setSelectedDep(null);
                }}
                className="px-3.5 py-1.5 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer"
              >
                Повторити збірку (Redeploy)
              </button>

              <button
                onClick={() => setSelectedDep(null)}
                className="px-4 py-1.5 text-xs font-medium text-white bg-[#1b231e] rounded-lg hover:bg-[#232f27] transition-colors"
              >
                Закрити
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
