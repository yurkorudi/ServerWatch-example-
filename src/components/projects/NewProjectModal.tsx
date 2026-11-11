import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';
import { sampleGitHubRepos } from '../../services/mockData';
import { GitHubRepoOption, SupportedFramework } from '../../types';
import {
  FolderGit2,
  GitBranch,
  Search,
  CheckCircle2,
  AlertTriangle,
  Rocket,
  Server,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  ExternalLink,
  Code2,
} from 'lucide-react';

export const NewProjectModal: React.FC = () => {
  const {
    newProjectModalOpen,
    setNewProjectModalOpen,
    servers,
    createProject,
    setSelectedProjectForDetail,
    user,
    setUser,
  } = useApp();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [searchRepo, setSearchRepo] = useState('');
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepoOption | null>(null);
  const [selectedBranch, setSelectedBranch] = useState('main');
  const [projectName, setProjectName] = useState('');
  const [selectedServerId, setSelectedServerId] = useState(servers[0]?.id || '');
  const [framework, setFramework] = useState<SupportedFramework>('Next.js');
  const [buildCommand, setBuildCommand] = useState('npm run build');
  const [outputDir, setOutputDir] = useState('.next');
  const [envVars, setEnvVars] = useState<{ key: string; value: string; isSecret: boolean }[]>([
    { key: 'NODE_ENV', value: 'production', isSecret: false },
  ]);
  const [newKey, setNewKey] = useState('');
  const [newVal, setNewVal] = useState('');
  const [isSecretVal, setIsSecretVal] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // GitHub connection simulation
  const handleConnectGitHub = () => {
    setUser((prev) => ({
      ...prev,
      githubConnected: true,
      githubUsername: 'pavlo-boyko',
    }));
  };

  const handleSelectRepo = (repo: GitHubRepoOption) => {
    setSelectedRepo(repo);
    setSelectedBranch(repo.defaultBranch);
    setProjectName(repo.name);
    setIsAnalyzing(true);

    setTimeout(() => {
      setIsAnalyzing(false);
      if (repo.isSupported) {
        setFramework(repo.detectedFramework as SupportedFramework);
        if (repo.detectedFramework === 'Next.js') {
          setBuildCommand('npm run build');
          setOutputDir('.next');
        } else if (repo.detectedFramework === 'React / Vite') {
          setBuildCommand('npm run build');
          setOutputDir('dist');
        } else if (repo.detectedFramework === 'Node.js / Express') {
          setBuildCommand('npm run build');
          setOutputDir('dist');
        } else if (repo.detectedFramework === 'Python / Django') {
          setBuildCommand('python manage.py collectstatic --noinput && python manage.py migrate');
          setOutputDir('staticfiles');
        } else {
          setBuildCommand('');
          setOutputDir('.');
        }
        setStep(2);
      }
    }, 700);
  };

  const handleAddEnvVar = () => {
    if (!newKey.trim()) return;
    setEnvVars((prev) => [
      ...prev,
      { key: newKey.trim(), value: newVal.trim(), isSecret: isSecretVal },
    ]);
    setNewKey('');
    setNewVal('');
    setIsSecretVal(false);
  };

  const handleRemoveEnvVar = (idx: number) => {
    setEnvVars((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleDeploy = () => {
    if (!selectedRepo) return;
    const project = createProject({
      name: projectName || selectedRepo.name,
      framework,
      repoOwner: selectedRepo.owner,
      repoName: selectedRepo.name,
      branch: selectedBranch,
      serverId: selectedServerId || servers[0]?.id,
      buildCommand,
      outputDir,
      envVars,
    });

    setNewProjectModalOpen(false);
    setSelectedProjectForDetail(project);
    setStep(1);
    setSelectedRepo(null);
  };

  const filteredRepos = sampleGitHubRepos.filter((r) =>
    r.name.toLowerCase().includes(searchRepo.toLowerCase())
  );

  return (
    <Modal
      isOpen={newProjectModalOpen}
      onClose={() => setNewProjectModalOpen(false)}
      title="Створення нового проєкту з GitHub"
      subtitle="ServerWatch автоматично визначить фреймворк, налаштує CI/CD та запустить деплой"
      maxWidth="2xl"
    >
      <div className="space-y-6">
        {/* Step Indicator */}
        <div className="flex items-center justify-between text-xs pb-3 border-b border-[#232f27]">
          <span className={step === 1 ? 'text-[#20b76a] font-semibold' : 'text-white'}>
            1. Вибір репозиторію
          </span>
          <span className="text-[#63736a]">→</span>
          <span className={step === 2 ? 'text-[#20b76a] font-semibold' : 'text-[#63736a]'}>
            2. Налаштування збірки
          </span>
          <span className="text-[#63736a]">→</span>
          <span className={step === 3 ? 'text-[#20b76a] font-semibold' : 'text-[#63736a]'}>
            3. Змінні середовища & Запуск
          </span>
        </div>

        {/* STEP 1: GitHub Connect & Repo selection */}
        {step === 1 && (
          <div className="space-y-4">
            {!user.githubConnected ? (
              <div className="p-6 bg-[#0d120f] border border-[#232f27] rounded-xl text-center space-y-3">
                <FolderGit2 className="w-10 h-10 text-[#9eada4] mx-auto" />
                <h3 className="text-sm font-semibold text-white">
                  Підключіть свій обліковий запис GitHub
                </h3>
                <p className="text-xs text-[#9eada4] max-w-md mx-auto">
                  ServerWatch потрібен доступ лише на читання ваших публічних і приватних репозиторіїв для налаштування вебхуків автодеплою.
                </p>
                <button
                  type="button"
                  onClick={handleConnectGitHub}
                  className="px-4 py-2.5 text-xs font-semibold text-white bg-[#24292e] hover:bg-[#2f363d] border border-[#444d56] rounded-lg transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <FolderGit2 className="w-4 h-4" />
                  <span>Connect GitHub Account</span>
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between text-xs text-[#9eada4]">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-medium">GitHub:</span>
                    <span className="font-mono text-[#20b76a]">@{user.githubUsername}</span>
                  </div>
                  <span className="text-[#63736a]">Доступно 6 репозиторіїв</span>
                </div>

                {/* Search repos */}
                <div className="relative">
                  <Search className="w-4 h-4 text-[#63736a] absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchRepo}
                    onChange={(e) => setSearchRepo(e.target.value)}
                    placeholder="Пошук репозиторію за назвою..."
                    className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-[#63736a] focus:outline-none"
                  />
                </div>

                {/* Repos list */}
                <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
                  {filteredRepos.map((repo) => (
                    <div
                      key={repo.id}
                      onClick={() => handleSelectRepo(repo)}
                      className={`p-3 bg-[#0d120f] border rounded-lg flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        selectedRepo?.id === repo.id
                          ? 'border-[#20b76a] bg-[#20b76a]/5'
                          : 'border-[#232f27] hover:border-[#20b76a]/40'
                      }`}
                    >
                      <div className="truncate">
                        <div className="flex items-center gap-2">
                          <FolderGit2 className="w-4 h-4 text-[#9eada4] shrink-0" />
                          <span className="text-xs font-semibold text-white font-mono truncate">
                            {repo.name}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#63736a] truncate mt-0.5">
                          {repo.description}
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        {repo.isSupported ? (
                          <span className="text-[10px] font-mono text-[#20b76a] bg-[#20b76a]/10 px-2 py-0.5 rounded">
                            {repo.detectedFramework}
                          </span>
                        ) : (
                          <span className="text-[10px] font-mono text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">
                            Unsupported
                          </span>
                        )}
                        <div className="text-[10px] text-[#63736a] mt-1">{repo.updatedAt}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Analysis state if selected */}
                {isAnalyzing && (
                  <div className="p-3 bg-[#0d120f] border border-[#232f27] rounded-lg text-xs text-[#20b76a] flex items-center gap-2">
                    <span className="w-3.5 h-3.5 border-2 border-[#20b76a] border-t-transparent rounded-full animate-spin" />
                    <span>ServerWatch аналізує структуру коду та файли конфігурації...</span>
                  </div>
                )}

                {/* Unsupported repo warning banner */}
                {selectedRepo && !selectedRepo.isSupported && (
                  <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-amber-400 font-semibold">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>НЕПІДТРИМУВАНИЙ РЕПОЗИТОРІЙ</span>
                    </div>
                    <p className="text-[#9eada4] leading-relaxed">
                      У репозиторії <strong>{selectedRepo.name}</strong> виявлено C++ / Bare-metal код. ServerWatch наразі підтримує лише веб-стеки для автоматизованого деплою.
                    </p>
                    <div className="text-[#63736a] text-[11px] pt-1">
                      Підтримувані технології: Next.js, React / Vite, Node.js / Express, Python / Django, Static HTML/CSS/JS.
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* STEP 2: Configure framework & build parameters */}
        {step === 2 && selectedRepo && (
          <div className="space-y-4">
            <div className="p-3 bg-[#0d120f] border border-[#232f27] rounded-lg flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-[#20b76a]" />
                <span className="font-mono text-white font-semibold">{selectedRepo.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <GitBranch className="w-3.5 h-3.5 text-[#63736a]" />
                <select
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className="bg-[#151b17] border border-[#232f27] rounded px-2 py-0.5 text-xs text-white font-mono focus:outline-none"
                >
                  {selectedRepo.branches.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#9eada4] mb-1.5">
                  Назва проєкту в ServerWatch
                </label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg px-3 py-2 text-xs text-white focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#9eada4] mb-1.5">
                  Цільовий сервер (Target Server)
                </label>
                <select
                  value={selectedServerId}
                  onChange={(e) => setSelectedServerId(e.target.value)}
                  className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                >
                  {servers.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.ip} · {s.region})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Framework Detection info */}
            <div className="p-3 bg-[#0d120f] border border-[#232f27] rounded-lg space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#9eada4]">Визначений фреймворк:</span>
                <span className="text-[#20b76a] font-semibold font-mono">{framework}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[#63736a] text-[11px] mb-1">Build Command</label>
                  <input
                    type="text"
                    value={buildCommand}
                    onChange={(e) => setBuildCommand(e.target.value)}
                    className="w-full bg-[#151b17] border border-[#232f27] rounded px-2.5 py-1.5 text-white font-mono focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[#63736a] text-[11px] mb-1">Output Directory</label>
                  <input
                    type="text"
                    value={outputDir}
                    onChange={(e) => setOutputDir(e.target.value)}
                    className="w-full bg-[#151b17] border border-[#232f27] rounded px-2.5 py-1.5 text-white font-mono focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2 text-xs font-medium text-[#9eada4] hover:text-white bg-[#1b231e] rounded-lg transition-colors cursor-pointer"
              >
                ← Назад
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-4 py-2 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer"
              >
                Додати Env Змінні →
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Environment Variables & Launch */}
        {step === 3 && (
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-medium text-white">
                  Змінні середовища (Environment Variables)
                </label>
                <span className="text-[11px] text-[#63736a]">Зашифровано на сервері</span>
              </div>

              {/* Existing env vars */}
              <div className="space-y-2 max-h-40 overflow-y-auto mb-3 pr-1">
                {envVars.map((v, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 bg-[#0d120f] border border-[#232f27] rounded-lg flex items-center justify-between text-xs font-mono"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-white font-semibold">{v.key}</span>
                      <span className="text-[#63736a]">=</span>
                      <span className="text-[#9eada4]">
                        {v.isSecret ? '••••••••••••' : v.value}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveEnvVar(idx)}
                      className="text-[#63736a] hover:text-red-400 p-1 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Env Form */}
              <div className="grid grid-cols-12 gap-2 bg-[#0d120f] p-2.5 border border-[#232f27] rounded-lg text-xs">
                <input
                  type="text"
                  placeholder="KEY"
                  value={newKey}
                  onChange={(e) => setNewKey(e.target.value)}
                  className="col-span-5 bg-[#151b17] border border-[#232f27] rounded px-2 py-1 text-white font-mono focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="VALUE"
                  value={newVal}
                  onChange={(e) => setNewVal(e.target.value)}
                  className="col-span-5 bg-[#151b17] border border-[#232f27] rounded px-2 py-1 text-white font-mono focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddEnvVar}
                  className="col-span-2 bg-[#20b76a] hover:bg-[#1ca15d] text-black font-semibold rounded flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Ready to Deploy Card */}
            <div className="p-4 bg-[#20b76a]/10 border border-[#20b76a]/30 rounded-xl space-y-2 text-xs">
              <div className="flex items-center gap-2 text-[#20b76a] font-semibold">
                <Rocket className="w-4 h-4" />
                <span>Все готово до розгортання</span>
              </div>
              <p className="text-[#9eada4] leading-relaxed">
                Після натискання кнопки ServerWatch клонує гілку <code className="text-white font-mono">{selectedBranch}</code>, встановить залежності та згенерує публічну SSL-адресу.
              </p>
            </div>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-4 py-2 text-xs font-medium text-[#9eada4] hover:text-white bg-[#1b231e] rounded-lg transition-colors cursor-pointer"
              >
                ← Назад
              </button>
              <button
                type="button"
                onClick={handleDeploy}
                className="px-5 py-2.5 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer flex items-center gap-2 shadow-lg"
              >
                <Rocket className="w-4 h-4" />
                <span>Запустити Deploy проєкту</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
