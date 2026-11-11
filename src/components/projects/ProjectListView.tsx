import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ProjectDetailView } from './ProjectDetailView';
import {
  FolderGit2,
  Plus,
  Search,
  ExternalLink,
  GitBranch,
  RotateCw,
  Server,
  Rocket,
  CheckCircle2,
  AlertTriangle,
  Play,
} from 'lucide-react';

export const ProjectListView: React.FC = () => {
  const {
    projects,
    selectedProjectForDetail,
    setSelectedProjectForDetail,
    setNewProjectModalOpen,
    triggerDeployment,
  } = useApp();

  const [search, setSearch] = useState('');
  const [frameworkFilter, setFrameworkFilter] = useState<string>('all');

  // If a project is selected for detail view, render ProjectDetailView
  if (selectedProjectForDetail) {
    return <ProjectDetailView />;
  }

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.repoName.toLowerCase().includes(search.toLowerCase());
    const matchesFw = frameworkFilter === 'all' || p.framework === frameworkFilter;
    return matchesSearch && matchesFw;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Проєкти та додатки (My Projects)
          </h1>
          <p className="text-xs sm:text-sm text-[#9eada4] mt-1">
            Автоматизовані деплої з GitHub репозиторіїв з нульовим часом простою
          </p>
        </div>

        <button
          onClick={() => setNewProjectModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer self-start sm:self-auto shadow-sm"
        >
          <Rocket className="w-4 h-4" />
          <span>New Project</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-3 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#63736a] absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Пошук проєктів за назвою чи репозиторієм..."
            className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-[#63736a] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1 bg-[#0d120f] border border-[#232f27] rounded-lg p-0.5 text-xs overflow-x-auto">
          {['all', 'Next.js', 'React / Vite', 'Node.js / Express', 'Python / Django'].map((fw) => (
            <button
              key={fw}
              onClick={() => setFrameworkFilter(fw)}
              className={`px-3 py-1 rounded whitespace-nowrap font-medium transition-colors ${
                frameworkFilter === fw
                  ? 'bg-[#20b76a] text-black font-semibold'
                  : 'text-[#9eada4] hover:text-white'
              }`}
            >
              {fw === 'all' ? 'Всі стеки' : fw}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-10 text-center space-y-3">
          <FolderGit2 className="w-10 h-10 text-[#63736a] mx-auto" />
          <h3 className="text-sm font-semibold text-white">Проєктів не знайдено</h3>
          <p className="text-xs text-[#9eada4] max-w-sm mx-auto">
            Не знайдено жодного проєкту за вказаними фільтрами.
          </p>
          <button
            onClick={() => setNewProjectModalOpen(true)}
            className="px-4 py-2 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer"
          >
            Створити перший проєкт
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-[#151b17] border border-[#232f27] hover:border-[#20b76a]/40 rounded-xl p-5 flex flex-col justify-between transition-colors space-y-4"
            >
              {/* Card Top */}
              <div className="flex items-start justify-between gap-3">
                <div className="truncate">
                  <div className="flex items-center gap-2">
                    <h3
                      onClick={() => setSelectedProjectForDetail(project)}
                      className="text-sm font-bold text-white font-mono hover:text-[#20b76a] transition-colors cursor-pointer truncate"
                    >
                      {project.name}
                    </h3>
                    <span className="text-[10px] font-mono text-[#20b76a] bg-[#20b76a]/10 px-2 py-0.5 rounded border border-[#20b76a]/20 shrink-0">
                      {project.framework}
                    </span>
                  </div>

                  <div className="text-xs text-[#9eada4] flex items-center gap-2 mt-1 truncate">
                    <span className="truncate">{project.repoOwner}/{project.repoName}</span>
                    <span className="text-[#63736a]">·</span>
                    <span className="flex items-center gap-1 font-mono text-white shrink-0">
                      <GitBranch className="w-3 h-3 text-[#20b76a]" />
                      {project.branch}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded shrink-0 font-medium ${
                    project.status === 'Success'
                      ? 'bg-[#20b76a]/10 text-[#20b76a]'
                      : project.status === 'In Progress'
                      ? 'bg-amber-400/10 text-amber-400'
                      : 'bg-red-400/10 text-red-400'
                  }`}
                >
                  {project.status}
                </span>
              </div>

              {/* Public URL Box */}
              <div className="p-2.5 bg-[#0d120f] border border-[#232f27] rounded-lg flex items-center justify-between text-xs font-mono">
                <a
                  href={project.publicUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#20b76a] hover:underline flex items-center gap-1.5 truncate"
                >
                  <span className="truncate">{project.publicUrl}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                <span className="text-[10px] text-[#63736a] shrink-0 font-sans">
                  {project.lastDeployedAt}
                </span>
              </div>

              {/* Server Target & Actions */}
              <div className="flex items-center justify-between text-xs pt-1 border-t border-[#232f27]/80">
                <div className="flex items-center gap-1.5 text-[#9eada4] text-[11px]">
                  <Server className="w-3 h-3 text-[#63736a]" />
                  <span>{project.serverName}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => triggerDeployment(project.id, 'redeploy')}
                    className="p-1.5 text-[#9eada4] hover:text-white hover:bg-[#1b231e] rounded transition-colors"
                    title="Швидкий Redeploy"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setSelectedProjectForDetail(project)}
                    className="px-2.5 py-1 text-xs font-semibold text-white bg-[#1b231e] hover:bg-[#232f27] border border-[#232f27] rounded transition-colors cursor-pointer"
                  >
                    Manage
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
