import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ProjectItem, DeploymentRecord } from '../../types';
import {
  FolderGit2,
  GitBranch,
  Rocket,
  RotateCw,
  Square,
  Play,
  Trash2,
  ExternalLink,
  Terminal,
  Shield,
  Plus,
  Search,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Eye,
  EyeOff,
  Copy,
  ArrowLeft,
} from 'lucide-react';

export const ProjectDetailView: React.FC = () => {
  const {
    selectedProjectForDetail,
    setSelectedProjectForDetail,
    deployments,
    triggerDeployment,
    restartProject,
    stopProject,
    deleteProject,
    updateProjectEnvVars,
    setActiveView,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'logs' | 'env' | 'history'>('overview');
  const [logsSearch, setLogsSearch] = useState('');
  const [logType, setLogType] = useState<'build' | 'runtime'>('build');
  const [showSecretMap, setShowSecretMap] = useState<Record<string, boolean>>({});
  const [newKey, setNewKey] = useState('');
  const [newVal, setNewVal] = useState('');
  const [newIsSecret, setNewIsSecret] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  if (!selectedProjectForDetail) return null;

  const project = selectedProjectForDetail;
  const projectDeployments = deployments.filter((d) => d.projectId === project.id);
  const latestDeployment = projectDeployments[0];

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(project.publicUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleToggleSecret = (key: string) => {
    setShowSecretMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAddEnv = () => {
    if (!newKey.trim()) return;
    const updated = [
      ...project.envVars,
      { key: newKey.trim(), value: newVal.trim(), isSecret: newIsSecret },
    ];
    updateProjectEnvVars(project.id, updated);
    setNewKey('');
    setNewVal('');
    setNewIsSecret(false);
  };

  const handleRemoveEnv = (key: string) => {
    const updated = project.envVars.filter((v) => v.key !== key);
    updateProjectEnvVars(project.id, updated);
  };

  // Filter logs
  const logsToDisplay = latestDeployment
    ? logType === 'build'
      ? latestDeployment.buildLogs
      : latestDeployment.runtimeLogs
    : [];

  const filteredLogs = logsToDisplay.filter((log) =>
    log.toLowerCase().includes(logsSearch.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Back button & Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSelectedProjectForDetail(null)}
            className="p-2 text-[#9eada4] hover:text-white hover:bg-[#151b17] border border-[#232f27] rounded-lg transition-colors cursor-pointer"
            title="Назад до списку проєктів"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-mono">
                {project.name}
              </h1>
              <span className="text-xs font-mono text-[#20b76a] bg-[#20b76a]/10 px-2 py-0.5 rounded border border-[#20b76a]/20">
                {project.framework}
              </span>
            </div>
            <div className="text-xs text-[#9eada4] flex items-center gap-2 mt-1">
              <span>{project.repoOwner}/{project.repoName}</span>
              <span className="text-[#63736a]">·</span>
              <span className="flex items-center gap-1 font-mono text-white">
                <GitBranch className="w-3 h-3 text-[#20b76a]" />
                {project.branch}
              </span>
              <span className="text-[#63736a]">·</span>
              <span>Сервер: <strong className="text-white">{project.serverName}</strong></span>
            </div>
          </div>
        </div>

        {/* Core Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {project.publicUrl && (
            <a
              href={project.publicUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#1b231e] hover:bg-[#232f27] border border-[#232f27] rounded-lg transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#20b76a]" />
              <span>Open Website</span>
            </a>
          )}

          <button
            onClick={() => triggerDeployment(project.id, 'redeploy')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer shadow-sm"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Redeploy</span>
          </button>

          <button
            onClick={() => restartProject(project.id)}
            className="p-1.5 text-[#9eada4] hover:text-white bg-[#151b17] hover:bg-[#1b231e] border border-[#232f27] rounded-lg transition-colors cursor-pointer"
            title="Restart Project Container"
          >
            <RotateCw className="w-4 h-4" />
          </button>

          <button
            onClick={() => stopProject(project.id)}
            className="p-1.5 text-[#9eada4] hover:text-amber-400 bg-[#151b17] hover:bg-[#1b231e] border border-[#232f27] rounded-lg transition-colors cursor-pointer"
            title="Stop Project"
          >
            <Square className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-[#232f27] pb-1 text-xs">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 font-medium border-b-2 transition-colors cursor-pointer ${
            activeTab === 'overview'
              ? 'border-[#20b76a] text-[#20b76a]'
              : 'border-transparent text-[#9eada4] hover:text-white'
          }`}
        >
          Overview & Pipeline
        </button>
        <button
          onClick={() => setActiveTab('logs')}
          className={`px-4 py-2 font-medium border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'logs'
              ? 'border-[#20b76a] text-[#20b76a]'
              : 'border-transparent text-[#9eada4] hover:text-white'
          }`}
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>Build & Runtime Logs</span>
        </button>
        <button
          onClick={() => setActiveTab('env')}
          className={`px-4 py-2 font-medium border-b-2 transition-colors cursor-pointer ${
            activeTab === 'env'
              ? 'border-[#20b76a] text-[#20b76a]'
              : 'border-transparent text-[#9eada4] hover:text-white'
          }`}
        >
          Environment Variables ({project.envVars.length})
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-4 py-2 font-medium border-b-2 transition-colors cursor-pointer ${
            activeTab === 'history'
              ? 'border-[#20b76a] text-[#20b76a]'
              : 'border-transparent text-[#9eada4] hover:text-white'
          }`}
        >
          Deployments History ({projectDeployments.length})
        </button>
      </div>

      {/* TAB 1: OVERVIEW & PIPELINE */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Status banner with live URL */}
          <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs text-[#63736a] uppercase font-mono">Deployment Status</div>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className={`text-sm font-semibold px-2.5 py-0.5 rounded ${
                    project.status === 'Success'
                      ? 'text-[#20b76a] bg-[#20b76a]/10'
                      : project.status === 'In Progress'
                      ? 'text-amber-400 bg-amber-400/10'
                      : 'text-red-400 bg-red-400/10'
                  }`}
                >
                  {project.status}
                </span>
                <span className="text-xs text-[#9eada4]">
                  Останнє оновлення: {project.lastDeployedAt}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-[#0d120f] border border-[#232f27] px-3 py-1.5 rounded-lg text-xs font-mono">
              <span className="text-[#20b76a] truncate max-w-xs">{project.publicUrl}</span>
              <button
                onClick={handleCopyUrl}
                className="text-[#9eada4] hover:text-white p-1 transition-colors cursor-pointer"
                title="Скопіювати посилання"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
              {copiedUrl && <span className="text-[10px] text-white">Copied!</span>}
            </div>
          </div>

          {/* 6-Step Pipeline Visualizer */}
          {latestDeployment && (
            <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Deployment Pipeline Execution
                  </h3>
                  <p className="text-xs text-[#63736a] font-mono">
                    Commit #{latestDeployment.commitSha} · Trigger: {latestDeployment.trigger}
                  </p>
                </div>
                <div className="text-xs font-mono text-[#9eada4] tabular-nums">
                  Тривалість: {latestDeployment.durationSec}s
                </div>
              </div>

              {/* Steps Progress Bars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2">
                {latestDeployment.steps.map((step, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg border text-xs space-y-1.5 ${
                      step.status === 'completed'
                        ? 'bg-[#0d120f] border-[#20b76a]/40 text-white'
                        : step.status === 'in_progress'
                        ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                        : step.status === 'failed'
                        ? 'bg-red-500/10 border-red-500/40 text-red-300'
                        : 'bg-[#0d120f] border-[#232f27] text-[#63736a]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span>0{idx + 1}</span>
                      {step.status === 'completed' && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#20b76a]" />
                      )}
                      {step.status === 'in_progress' && (
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                      )}
                      {step.status === 'failed' && (
                        <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                      )}
                    </div>
                    <div className="font-semibold text-xs truncate">{step.name}</div>
                    <div className="text-[10px] font-mono">
                      {step.status === 'completed'
                        ? `${step.durationSec || 4}s`
                        : step.status === 'in_progress'
                        ? 'Executing...'
                        : 'Waiting'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Configuration Snapshot */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-4 text-xs space-y-1 font-mono">
              <span className="text-[#63736a] text-[10px] uppercase font-sans">Build Command</span>
              <div className="text-white font-medium bg-[#0d120f] p-2 rounded border border-[#232f27]">
                {project.buildCommand || 'none (static)'}
              </div>
            </div>

            <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-4 text-xs space-y-1 font-mono">
              <span className="text-[#63736a] text-[10px] uppercase font-sans">Output Directory</span>
              <div className="text-white font-medium bg-[#0d120f] p-2 rounded border border-[#232f27]">
                {project.outputDir || '/'}
              </div>
            </div>

            <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-4 text-xs space-y-1 font-mono">
              <span className="text-[#63736a] text-[10px] uppercase font-sans">Auto-Deploy on Push</span>
              <div className="text-[#20b76a] font-medium bg-[#0d120f] p-2 rounded border border-[#232f27] flex items-center justify-between">
                <span>Enabled (GitHub Webhook)</span>
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Danger zone */}
          <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-xl flex items-center justify-between text-xs">
            <div>
              <div className="font-semibold text-red-400">Видалити проєкт</div>
              <div className="text-[#63736a] text-[11px]">
                Видаляє конфігурацію, історію збірок та зупиняє контейнер.
              </div>
            </div>

            {!confirmDelete ? (
              <button
                onClick={() => setConfirmDelete(true)}
                className="px-3 py-1.5 text-xs text-red-400 hover:text-white bg-red-500/10 hover:bg-red-500/20 rounded border border-red-500/30 transition-colors"
              >
                Delete Project
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => deleteProject(project.id)}
                  className="px-2.5 py-1 text-xs font-semibold text-white bg-red-600 rounded"
                >
                  Підтвердити видалення
                </button>
                <button
                  onClick={() => setConfirmDelete(false)}
                  className="text-xs text-[#9eada4] hover:text-white"
                >
                  Скасувати
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: LOGS VIEWER */}
      {activeTab === 'logs' && (
        <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-1 bg-[#0d120f] border border-[#232f27] rounded-lg p-0.5 text-xs">
              <button
                onClick={() => setLogType('build')}
                className={`px-3 py-1 rounded font-medium transition-colors ${
                  logType === 'build' ? 'bg-[#20b76a] text-black font-semibold' : 'text-[#9eada4]'
                }`}
              >
                Build Logs
              </button>
              <button
                onClick={() => setLogType('runtime')}
                className={`px-3 py-1 rounded font-medium transition-colors ${
                  logType === 'runtime' ? 'bg-[#20b76a] text-black font-semibold' : 'text-[#9eada4]'
                }`}
              >
                Runtime Logs
              </button>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-[#63736a] absolute left-3 top-2" />
              <input
                type="text"
                value={logsSearch}
                onChange={(e) => setLogsSearch(e.target.value)}
                placeholder="Пошук у логах..."
                className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg pl-8 pr-3 py-1 text-xs text-white placeholder-[#63736a] focus:outline-none font-mono"
              />
            </div>
          </div>

          {/* Console Output */}
          <div className="bg-[#080a09] border border-[#232f27] rounded-lg p-4 font-mono text-xs text-[#9eada4] h-96 overflow-y-auto space-y-1">
            {filteredLogs.length === 0 ? (
              <div className="text-center py-12 text-[#63736a]">
                Немає логів для відображення за вказаним фільтром
              </div>
            ) : (
              filteredLogs.map((log, idx) => (
                <div
                  key={idx}
                  className={`leading-relaxed ${
                    log.includes('ERROR') || log.includes('failed')
                      ? 'text-red-400 font-semibold'
                      : log.includes('Success') || log.includes('✓') || log.includes('🟢')
                      ? 'text-[#20b76a]'
                      : log.includes('Step')
                      ? 'text-sky-300'
                      : ''
                  }`}
                >
                  {log}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 3: ENVIRONMENT VARIABLES */}
      {activeTab === 'env' && (
        <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-white">Environment Variables</h3>
              <p className="text-xs text-[#63736a]">
                Змінні конфігурації передаються під час збірки та виконання додатку
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {project.envVars.map((item) => (
              <div
                key={item.key}
                className="p-3 bg-[#0d120f] border border-[#232f27] rounded-lg flex items-center justify-between text-xs font-mono"
              >
                <div className="flex items-center gap-3">
                  <span className="text-white font-semibold">{item.key}</span>
                  <span className="text-[#63736a]">=</span>
                  <span className="text-[#9eada4]">
                    {item.isSecret && !showSecretMap[item.key] ? '••••••••••••••••' : item.value}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {item.isSecret && (
                    <button
                      onClick={() => handleToggleSecret(item.key)}
                      className="p-1 text-[#63736a] hover:text-white transition-colors"
                      title={showSecretMap[item.key] ? 'Приховати' : 'Показати'}
                    >
                      {showSecretMap[item.key] ? (
                        <EyeOff className="w-3.5 h-3.5" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}
                  <button
                    onClick={() => handleRemoveEnv(item.key)}
                    className="p-1 text-[#63736a] hover:text-red-400 transition-colors"
                    title="Видалити змінну"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add form */}
          <div className="pt-2 border-t border-[#232f27]">
            <div className="text-xs font-medium text-white mb-2">Додати нову змінну</div>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs">
              <input
                type="text"
                placeholder="VARIABLE_NAME"
                value={newKey}
                onChange={(e) => setNewKey(e.target.value)}
                className="sm:col-span-5 bg-[#0d120f] border border-[#232f27] rounded px-3 py-2 text-white font-mono focus:outline-none"
              />
              <input
                type="text"
                placeholder="variable_value"
                value={newVal}
                onChange={(e) => setNewVal(e.target.value)}
                className="sm:col-span-5 bg-[#0d120f] border border-[#232f27] rounded px-3 py-2 text-white font-mono focus:outline-none"
              />
              <button
                onClick={handleAddEnv}
                className="sm:col-span-2 bg-[#20b76a] hover:bg-[#1ca15d] text-black font-semibold rounded py-2 transition-colors cursor-pointer"
              >
                Зберегти
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: DEPLOYMENT HISTORY */}
      {activeTab === 'history' && (
        <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-5 space-y-3">
          <h3 className="text-sm font-semibold text-white mb-2">
            Історія запусків для цього проєкту
          </h3>
          <div className="space-y-2">
            {projectDeployments.map((dep) => (
              <div
                key={dep.id}
                className="p-3.5 bg-[#0d120f] border border-[#232f27] rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        dep.status === 'Success'
                          ? 'bg-[#20b76a]/10 text-[#20b76a]'
                          : dep.status === 'In Progress'
                          ? 'bg-amber-400/10 text-amber-400'
                          : 'bg-red-400/10 text-red-400'
                      }`}
                    >
                      {dep.status}
                    </span>
                    <span className="font-mono text-white font-semibold">#{dep.commitSha}</span>
                    <span className="text-[#63736a]">·</span>
                    <span className="font-mono text-[#9eada4]">{dep.branch}</span>
                  </div>
                  <div className="text-[11px] text-[#9eada4] mt-1 font-mono">
                    {dep.commitMessage}
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono text-[#63736a]">
                  <div className="text-right">
                    <div>{dep.startedAt}</div>
                    <div className="text-[10px]">{dep.durationSec}s</div>
                  </div>
                  <button
                    onClick={() => triggerDeployment(project.id, 'redeploy')}
                    className="px-2.5 py-1 text-xs text-[#20b76a] hover:text-white bg-[#20b76a]/10 hover:bg-[#20b76a]/20 border border-[#20b76a]/30 rounded transition-colors"
                  >
                    Rollback
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
