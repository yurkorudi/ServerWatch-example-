import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  ServerItem,
  ProjectItem,
  DeploymentRecord,
  NotificationItem,
  VPSPlan,
  InvoiceItem,
  SupportedFramework,
} from '../types';
import {
  initialUser,
  initialServers,
  initialProjects,
  initialDeployments,
  initialNotifications,
  initialVPSPlans,
  initialInvoices,
} from '../services/mockData';

export type ActiveView =
  | 'landing'
  | 'dashboard'
  | 'servers'
  | 'projects'
  | 'deployments'
  | 'notifications'
  | 'billing'
  | 'marketplace'
  | 'settings';

interface AppContextType {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  isLoggedIn: boolean;
  setIsLoggedIn: (val: boolean) => void;
  timeRange: '1h' | '24h' | '7d';
  setTimeRange: (range: '1h' | '24h' | '7d') => void;

  // Data collections
  servers: ServerItem[];
  projects: ProjectItem[];
  deployments: DeploymentRecord[];
  notifications: NotificationItem[];
  vpsPlans: VPSPlan[];
  invoices: InvoiceItem[];

  // Modals state
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  authModalMode: 'login' | 'register' | 'totp' | 'telegram';
  setAuthModalMode: (mode: 'login' | 'register' | 'totp' | 'telegram') => void;
  
  addServerModalOpen: boolean;
  setAddServerModalOpen: (open: boolean) => void;

  newProjectModalOpen: boolean;
  setNewProjectModalOpen: (open: boolean) => void;

  selectedServerForDetail: ServerItem | null;
  setSelectedServerForDetail: (server: ServerItem | null) => void;

  selectedProjectForDetail: ProjectItem | null;
  setSelectedProjectForDetail: (project: ProjectItem | null) => void;

  selectedDeploymentForDetail: DeploymentRecord | null;
  setSelectedDeploymentForDetail: (deployment: DeploymentRecord | null) => void;

  liqpayModalOpen: boolean;
  setLiqpayModalOpen: (open: boolean) => void;

  totpSetupModalOpen: boolean;
  setTotpSetupModalOpen: (open: boolean) => void;

  vpsCheckoutPlan: VPSPlan | null;
  setVpsCheckoutPlan: (plan: VPSPlan | null) => void;

  // Action Handlers
  addServer: (serverData: Partial<ServerItem>) => ServerItem;
  restartServer: (id: string) => void;
  removeServer: (id: string) => void;

  createProject: (data: {
    name: string;
    framework: SupportedFramework;
    repoOwner: string;
    repoName: string;
    branch: string;
    serverId: string;
    buildCommand: string;
    outputDir: string;
    envVars: { key: string; value: string; isSecret: boolean }[];
  }) => ProjectItem;
  triggerDeployment: (projectId: string, triggerType?: 'manual' | 'redeploy' | 'git push') => DeploymentRecord;
  stopProject: (projectId: string) => void;
  restartProject: (projectId: string) => void;
  deleteProject: (projectId: string) => void;
  updateProjectEnvVars: (projectId: string, envVars: { key: string; value: string; isSecret: boolean }[]) => void;

  provisionVPS: (config: {
    plan: VPSPlan;
    region: string;
    os: string;
    hostname: string;
  }) => Promise<ServerItem>;

  processLiqPayPayment: (planType: 'developer') => Promise<boolean>;
  cancelSubscription: () => void;

  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  clearNotifications: () => void;

  toggleTelegramLink: (telegramUsername?: string) => void;
  verifyAndEnableTOTP: (code: string) => { success: boolean; message: string };
  disableTOTP: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [timeRange, setTimeRange] = useState<'1h' | '24h' | '7d'>('24h');

  // User state
  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('sw_user');
    return saved ? JSON.parse(saved) : initialUser;
  });

  // Servers
  const [servers, setServers] = useState<ServerItem[]>(() => {
    const saved = localStorage.getItem('sw_servers');
    return saved ? JSON.parse(saved) : initialServers;
  });

  // Projects
  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    const saved = localStorage.getItem('sw_projects');
    return saved ? JSON.parse(saved) : initialProjects;
  });

  // Deployments
  const [deployments, setDeployments] = useState<DeploymentRecord[]>(() => {
    const saved = localStorage.getItem('sw_deployments');
    return saved ? JSON.parse(saved) : initialDeployments;
  });

  // Notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('sw_notifications');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  // Invoices & VPS Plans
  const [invoices, setInvoices] = useState<InvoiceItem[]>(() => {
    const saved = localStorage.getItem('sw_invoices');
    return saved ? JSON.parse(saved) : initialInvoices;
  });
  const [vpsPlans] = useState<VPSPlan[]>(initialVPSPlans);

  // Modals
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | 'totp' | 'telegram'>('login');
  const [addServerModalOpen, setAddServerModalOpen] = useState(false);
  const [newProjectModalOpen, setNewProjectModalOpen] = useState(false);
  const [selectedServerForDetail, setSelectedServerForDetail] = useState<ServerItem | null>(null);
  const [selectedProjectForDetail, setSelectedProjectForDetail] = useState<ProjectItem | null>(null);
  const [selectedDeploymentForDetail, setSelectedDeploymentForDetail] = useState<DeploymentRecord | null>(null);
  const [liqpayModalOpen, setLiqpayModalOpen] = useState(false);
  const [totpSetupModalOpen, setTotpSetupModalOpen] = useState(false);
  const [vpsCheckoutPlan, setVpsCheckoutPlan] = useState<VPSPlan | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('sw_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('sw_servers', JSON.stringify(servers));
  }, [servers]);

  useEffect(() => {
    localStorage.setItem('sw_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('sw_deployments', JSON.stringify(deployments));
  }, [deployments]);

  useEffect(() => {
    localStorage.setItem('sw_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('sw_invoices', JSON.stringify(invoices));
  }, [invoices]);

  // Server Actions
  const addServer = (serverData: Partial<ServerItem>): ServerItem => {
    const newServer: ServerItem = {
      id: `srv-${Date.now().toString().slice(-4)}`,
      name: serverData.name || `custom-server-${servers.length + 1}`,
      ip: serverData.ip || `194.182.${Math.floor(Math.random() * 200)}.${Math.floor(Math.random() * 200)}`,
      os: serverData.os || 'Ubuntu 24.04 LTS (x86_64)',
      cpuCores: serverData.cpuCores || 2,
      ramGb: serverData.ramGb || 4,
      diskGb: serverData.diskGb || 80,
      uptimeDays: 1,
      status: 'online',
      cpuUsage: Math.floor(Math.random() * 25) + 15,
      ramUsage: Math.floor(Math.random() * 30) + 30,
      diskUsage: 22,
      networkTrafficMb: 12.4,
      region: serverData.region || 'Frankfurt (FRA1)',
      provider: serverData.provider || 'Custom Server',
      createdAt: new Date().toISOString().split('T')[0],
      metricsHistory: {
        '1h': Array.from({ length: 12 }, (_, i) => ({
          time: `${i * 5}m ago`,
          cpu: 20 + Math.round(Math.random() * 10),
          ram: 35 + Math.round(Math.random() * 5),
          disk: 22,
          networkIn: 5,
          networkOut: 8,
        })),
        '24h': Array.from({ length: 24 }, (_, i) => ({
          time: `${i}h ago`,
          cpu: 22 + Math.round(Math.random() * 12),
          ram: 38 + Math.round(Math.random() * 8),
          disk: 22,
          networkIn: 8,
          networkOut: 12,
        })),
        '7d': Array.from({ length: 28 }, (_, i) => ({
          time: `Day ${i + 1}`,
          cpu: 25 + Math.round(Math.random() * 10),
          ram: 40 + Math.round(Math.random() * 5),
          disk: 22,
          networkIn: 10,
          networkOut: 15,
        })),
      },
    };

    setServers((prev) => [newServer, ...prev]);

    // Push notification
    const notif: NotificationItem = {
      id: `notif-${Date.now()}`,
      type: 'server',
      title: 'Новий сервер успішно підключено',
      message: `Сервер ${newServer.name} (${newServer.ip}) підключено до моніторингу ServerWatch.`,
      timestamp: 'Щойно',
      read: false,
      serverId: newServer.id,
      serverName: newServer.name,
      severity: 'success',
    };
    setNotifications((prev) => [notif, ...prev]);

    return newServer;
  };

  const restartServer = (id: string) => {
    setServers((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: 'warning' } : s))
    );

    const targetServer = servers.find((s) => s.id === id);

    setTimeout(() => {
      setServers((prev) =>
        prev.map((s) =>
          s.id === id
            ? {
                ...s,
                status: 'online',
                uptimeDays: 0,
                cpuUsage: 14,
                ramUsage: 28,
              }
            : s
        )
      );

      const notif: NotificationItem = {
        id: `notif-${Date.now()}`,
        type: 'server',
        title: 'Перезавантаження сервера успішне',
        message: `Сервер ${targetServer?.name || id} успішно перезавантажено. Всі системні служби активні.`,
        timestamp: 'Щойно',
        read: false,
        serverId: id,
        serverName: targetServer?.name,
        severity: 'success',
      };
      setNotifications((prev) => [notif, ...prev]);
    }, 2500);
  };

  const removeServer = (id: string) => {
    const target = servers.find((s) => s.id === id);
    setServers((prev) => prev.filter((s) => s.id !== id));
    if (selectedServerForDetail?.id === id) {
      setSelectedServerForDetail(null);
    }
    const notif: NotificationItem = {
      id: `notif-${Date.now()}`,
      type: 'server',
      title: 'Сервер видалено',
      message: `Сервер ${target?.name || id} відключено від ServerWatch.`,
      timestamp: 'Щойно',
      read: false,
      severity: 'info',
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  // Projects & Deployment Pipeline
  const createProject = (data: {
    name: string;
    framework: SupportedFramework;
    repoOwner: string;
    repoName: string;
    branch: string;
    serverId: string;
    buildCommand: string;
    outputDir: string;
    envVars: { key: string; value: string; isSecret: boolean }[];
  }): ProjectItem => {
    const targetServer = servers.find((s) => s.id === data.serverId) || servers[0];
    const newProject: ProjectItem = {
      id: `prj-${Date.now().toString().slice(-4)}`,
      name: data.name,
      framework: data.framework,
      repoOwner: data.repoOwner,
      repoName: data.repoName,
      branch: data.branch,
      status: 'In Progress',
      publicUrl: `https://${data.name}.sw.app`,
      serverId: targetServer.id,
      serverName: targetServer.name,
      rootDir: '/',
      buildCommand: data.buildCommand,
      outputDir: data.outputDir,
      envVars: data.envVars,
      lastDeployedAt: 'Щойно створено',
      autoDeploy: true,
      activeDeploymentsCount: 1,
    };

    setProjects((prev) => [newProject, ...prev]);

    // Automatically trigger initial deployment pipeline!
    triggerDeployment(newProject.id, 'manual');

    return newProject;
  };

  const triggerDeployment = (
    projectId: string,
    triggerType: 'manual' | 'redeploy' | 'git push' = 'manual'
  ): DeploymentRecord => {
    const project = projects.find((p) => p.id === projectId);
    const projectName = project ? project.name : 'serverwatch-app';
    const branchName = project ? project.branch : 'main';
    const randomSha = Math.random().toString(16).substring(2, 9);

    const newDep: DeploymentRecord = {
      id: `dep-${Date.now().toString().slice(-4)}`,
      projectId,
      projectName,
      commitSha: randomSha,
      commitMessage: triggerType === 'redeploy' ? 'manual: trigger production rebuild' : 'feat: optimize assets and production release',
      branch: branchName,
      status: 'In Progress',
      trigger: triggerType,
      startedAt: 'Щойно',
      durationSec: 0,
      steps: [
        { name: 'Repository Analysis', status: 'in_progress' },
        { name: 'Environment Setup', status: 'pending' },
        { name: 'Dependencies Installation', status: 'pending' },
        { name: 'Build', status: 'pending' },
        { name: 'Application Startup', status: 'pending' },
        { name: 'Deployment Completed', status: 'pending' },
      ],
      buildLogs: [
        `[${new Date().toLocaleTimeString()}] ⚡ ServerWatch Agent received deployment trigger (${triggerType})`,
        `[${new Date().toLocaleTimeString()}] 🔍 [Step 1/6] Analyzing repository tree and framework manifests...`,
      ],
      runtimeLogs: [],
    };

    setDeployments((prev) => [newDep, ...prev]);

    // Update project status to In Progress
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, status: 'In Progress' } : p))
    );

    // Run simulated pipeline progression
    const simulateStep = (stepIndex: number) => {
      setTimeout(() => {
        setDeployments((prev) =>
          prev.map((d) => {
            if (d.id !== newDep.id) return d;

            const updatedSteps = d.steps.map((step, idx) => {
              if (idx < stepIndex) return { ...step, status: 'completed' as const, durationSec: idx === 2 ? 18 : 6 };
              if (idx === stepIndex) return { ...step, status: 'completed' as const, durationSec: 8 };
              if (idx === stepIndex + 1) return { ...step, status: 'in_progress' as const };
              return step;
            });

            const logMessages: Record<number, string[]> = {
              0: [
                `[${new Date().toLocaleTimeString()}] ✓ Detected configuration: ${project?.framework || 'Modern Stack'}`,
                `[${new Date().toLocaleTimeString()}] 📦 [Step 2/6] Preparing isolated execution sandbox container...`,
              ],
              1: [
                `[${new Date().toLocaleTimeString()}] ✓ Node/Python runtime environment initialized`,
                `[${new Date().toLocaleTimeString()}] 📥 [Step 3/6] Installing dependencies via package manager...`,
              ],
              2: [
                `[${new Date().toLocaleTimeString()}] ✓ Dependencies resolved cleanly (0 audit vulnerabilities)`,
                `[${new Date().toLocaleTimeString()}] 🔨 [Step 4/6] Running build script: ${project?.buildCommand || 'npm run build'}`,
              ],
              3: [
                `[${new Date().toLocaleTimeString()}] ✓ Production bundle generated in ${project?.outputDir || 'dist'}`,
                `[${new Date().toLocaleTimeString()}] 🚀 [Step 5/6] Starting application worker daemon...`,
              ],
              4: [
                `[${new Date().toLocaleTimeString()}] ✓ Health probe returned HTTP 200 OK`,
                `[${new Date().toLocaleTimeString()}] 🟢 [Step 6/6] Zero-downtime routing active at ${project?.publicUrl || 'https://sw.app'}`,
              ],
            };

            const extraLogs = logMessages[stepIndex] || [];
            const isLast = stepIndex >= 4;

            return {
              ...d,
              status: isLast ? ('Success' as const) : ('In Progress' as const),
              durationSec: (stepIndex + 1) * 8,
              steps: updatedSteps,
              buildLogs: [...d.buildLogs, ...extraLogs],
              runtimeLogs: isLast ? [
                `[${new Date().toLocaleTimeString()}] Application worker [ready] on port 3000`,
                `[${new Date().toLocaleTimeString()}] GET / 200 OK 18ms`,
              ] : d.runtimeLogs,
            };
          })
        );

        if (stepIndex < 4) {
          simulateStep(stepIndex + 1);
        } else {
          // Finished
          setProjects((prev) =>
            prev.map((p) =>
              p.id === projectId
                ? { ...p, status: 'Success', lastDeployedAt: 'Щойно' }
                : p
            )
          );

          const notif: NotificationItem = {
            id: `notif-${Date.now()}`,
            type: 'deploy',
            title: 'Деплой успішно виконано',
            message: `Проєкт ${projectName} розгорнуто. Публічна адреса: ${project?.publicUrl}`,
            timestamp: 'Щойно',
            read: false,
            projectId,
            severity: 'success',
          };
          setNotifications((prev) => [notif, ...prev]);
        }
      }, 1500);
    };

    simulateStep(0);

    return newDep;
  };

  const stopProject = (projectId: string) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, status: 'Cancelled' } : p))
    );
    const notif: NotificationItem = {
      id: `notif-${Date.now()}`,
      type: 'deploy',
      title: 'Проєкт зупинено',
      message: `Роботу контейнера проєкту призупинено.`,
      timestamp: 'Щойно',
      read: false,
      projectId,
      severity: 'warning',
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  const restartProject = (projectId: string) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, status: 'In Progress' } : p))
    );
    setTimeout(() => {
      setProjects((prev) =>
        prev.map((p) => (p.id === projectId ? { ...p, status: 'Success' } : p))
      );
      const notif: NotificationItem = {
        id: `notif-${Date.now()}`,
        type: 'deploy',
        title: 'Проєкт перезапущено',
        message: `Всі процеси проєкту успішно відновлено.`,
        timestamp: 'Щойно',
        read: false,
        projectId,
        severity: 'success',
      };
      setNotifications((prev) => [notif, ...prev]);
    }, 1800);
  };

  const deleteProject = (projectId: string) => {
    const target = projects.find((p) => p.id === projectId);
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
    if (selectedProjectForDetail?.id === projectId) {
      setSelectedProjectForDetail(null);
    }
    const notif: NotificationItem = {
      id: `notif-${Date.now()}`,
      type: 'deploy',
      title: 'Проєкт видалено',
      message: `Проєкт ${target?.name || projectId} та його налаштування видалено.`,
      timestamp: 'Щойно',
      read: false,
      severity: 'info',
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  const updateProjectEnvVars = (
    projectId: string,
    envVars: { key: string; value: string; isSecret: boolean }[]
  ) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, envVars } : p))
    );
    if (selectedProjectForDetail && selectedProjectForDetail.id === projectId) {
      setSelectedProjectForDetail({ ...selectedProjectForDetail, envVars });
    }
  };

  // VPS Provisioning
  const provisionVPS = async (config: {
    plan: VPSPlan;
    region: string;
    os: string;
    hostname: string;
  }): Promise<ServerItem> => {
    // Generate new ServerWatch server instance
    const newServer: ServerItem = {
      id: `srv-vps-${Date.now().toString().slice(-4)}`,
      name: config.hostname || `${config.plan.name.toLowerCase().replace(/\s+/g, '-')}-${config.region.split(' ')[0].toLowerCase()}`,
      ip: `167.99.${Math.floor(Math.random() * 200)}.${Math.floor(Math.random() * 200)}`,
      os: config.os,
      cpuCores: config.plan.vcpu,
      ramGb: config.plan.ramGb,
      diskGb: config.plan.ssdGb,
      uptimeDays: 0,
      status: 'online',
      cpuUsage: 12,
      ramUsage: 24,
      diskUsage: 8,
      networkTrafficMb: 4.2,
      region: config.region,
      provider: 'DigitalOcean',
      createdAt: new Date().toISOString().split('T')[0],
      metricsHistory: {
        '1h': Array.from({ length: 12 }, (_, i) => ({
          time: `${i * 5}m ago`,
          cpu: 10 + Math.round(Math.random() * 8),
          ram: 20 + Math.round(Math.random() * 5),
          disk: 8,
          networkIn: 2,
          networkOut: 4,
        })),
        '24h': Array.from({ length: 24 }, (_, i) => ({
          time: `${i}h ago`,
          cpu: 12 + Math.round(Math.random() * 6),
          ram: 22 + Math.round(Math.random() * 4),
          disk: 8,
          networkIn: 3,
          networkOut: 5,
        })),
        '7d': Array.from({ length: 28 }, (_, i) => ({
          time: `Day ${i + 1}`,
          cpu: 12,
          ram: 22,
          disk: 8,
          networkIn: 3,
          networkOut: 5,
        })),
      },
    };

    setServers((prev) => [newServer, ...prev]);

    // Push invoice for VPS
    const vpsInvoice: InvoiceItem = {
      id: `inv-vps-${Date.now().toString().slice(-4)}`,
      invoiceNumber: `SW-VPS-${Math.floor(Math.random() * 9000 + 1000)}`,
      date: 'Сьогодні',
      amount: config.plan.priceMonthly,
      status: 'Paid',
      description: `VPS Cloud Instance: ${config.plan.name} (${config.region})`,
      paymentMethod: 'LiqPay / Card',
    };
    setInvoices((prev) => [vpsInvoice, ...prev]);

    const notif: NotificationItem = {
      id: `notif-${Date.now()}`,
      type: 'server',
      title: 'VPS успішно розгорнуто',
      message: `Сервер ${newServer.name} (${newServer.ip}) створено на базі DigitalOcean та підключено до My Servers.`,
      timestamp: 'Щойно',
      read: false,
      serverId: newServer.id,
      serverName: newServer.name,
      severity: 'success',
    };
    setNotifications((prev) => [notif, ...prev]);

    return newServer;
  };

  // LiqPay Payment Simulator
  const processLiqPayPayment = async (_planType: 'developer'): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setUser((prev) => ({
          ...prev,
          plan: 'developer',
          subscriptionStatus: 'active',
          nextBillingDate: '11 Грудня 2026',
        }));

        const newInvoice: InvoiceItem = {
          id: `inv-${Date.now().toString().slice(-4)}`,
          invoiceNumber: `SW-INV-2026-${Math.floor(Math.random() * 900 + 100)}`,
          date: 'Сьогодні',
          amount: 20.0,
          status: 'Paid',
          description: 'ServerWatch Developer Plan (1 month)',
          paymentMethod: 'LiqPay / Visa •••• 4242',
        };
        setInvoices((prev) => [newInvoice, ...prev]);

        const notif: NotificationItem = {
          id: `notif-${Date.now()}`,
          type: 'billing',
          title: 'Оплату підписки отримано',
          message: 'Підписку Developer Plan успішно активовано на $20.00 через LiqPay.',
          timestamp: 'Щойно',
          read: false,
          severity: 'success',
        };
        setNotifications((prev) => [notif, ...prev]);

        resolve(true);
      }, 1400);
    });
  };

  const cancelSubscription = () => {
    setUser((prev) => ({
      ...prev,
      subscriptionStatus: 'cancelled',
    }));
    const notif: NotificationItem = {
      id: `notif-${Date.now()}`,
      type: 'billing',
      title: 'Підписку скасовано',
      message: 'Ваша підписка не поновлюватиметься після завершення поточного періоду.',
      timestamp: 'Щойно',
      read: false,
      severity: 'info',
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  // Notification actions
  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  // Telegram & TOTP
  const toggleTelegramLink = (username?: string) => {
    setUser((prev) => {
      const nextLinked = !prev.isTelegramLinked;
      return {
        ...prev,
        isTelegramLinked: nextLinked,
        telegramUsername: nextLinked ? (username || 'pablo_devops') : undefined,
      };
    });
  };

  const verifyAndEnableTOTP = (code: string) => {
    const cleanCode = code.trim().replace(/\s+/g, '');
    if (cleanCode.length === 6 && /^\d+$/.test(cleanCode)) {
      setUser((prev) => ({
        ...prev,
        twoFactorEnabled: true,
      }));
      const notif: NotificationItem = {
        id: `notif-${Date.now()}`,
        type: 'security',
        title: '2FA автентифікація активована',
        message: 'Google Authenticator (TOTP) успішно захищає ваш обліковий запис.',
        timestamp: 'Щойно',
        read: false,
        severity: 'success',
      };
      setNotifications((prev) => [notif, ...prev]);
      return { success: true, message: 'Двофакторну автентифікацію успішно увімкнено!' };
    }
    return { success: false, message: 'Неправильний 6-значний код. Спробуйте ще раз.' };
  };

  const disableTOTP = () => {
    setUser((prev) => ({
      ...prev,
      twoFactorEnabled: false,
    }));
    const notif: NotificationItem = {
      id: `notif-${Date.now()}`,
      type: 'security',
      title: '2FA вимкнено',
      message: 'Двофакторну автентифікацію було вимкнено в налаштуваннях безпеки.',
      timestamp: 'Щойно',
      read: false,
      severity: 'warning',
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        activeView,
        setActiveView,
        user,
        setUser,
        isLoggedIn,
        setIsLoggedIn,
        timeRange,
        setTimeRange,
        servers,
        projects,
        deployments,
        notifications,
        vpsPlans,
        invoices,
        authModalOpen,
        setAuthModalOpen,
        authModalMode,
        setAuthModalMode,
        addServerModalOpen,
        setAddServerModalOpen,
        newProjectModalOpen,
        setNewProjectModalOpen,
        selectedServerForDetail,
        setSelectedServerForDetail,
        selectedProjectForDetail,
        setSelectedProjectForDetail,
        selectedDeploymentForDetail,
        setSelectedDeploymentForDetail,
        liqpayModalOpen,
        setLiqpayModalOpen,
        totpSetupModalOpen,
        setTotpSetupModalOpen,
        vpsCheckoutPlan,
        setVpsCheckoutPlan,
        addServer,
        restartServer,
        removeServer,
        createProject,
        triggerDeployment,
        stopProject,
        restartProject,
        deleteProject,
        updateProjectEnvVars,
        provisionVPS,
        processLiqPayPayment,
        cancelSubscription,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        clearNotifications,
        toggleTelegramLink,
        verifyAndEnableTOTP,
        disableTOTP,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
