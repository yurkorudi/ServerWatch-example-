export type SupportedFramework =
  | 'Next.js'
  | 'React / Vite'
  | 'Node.js / Express'
  | 'Python / Django'
  | 'Static HTML / CSS / JavaScript';

export type DeploymentStatus = 'Success' | 'In Progress' | 'Failed' | 'Pending' | 'Cancelled';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  isTelegramLinked: boolean;
  telegramUsername?: string;
  twoFactorEnabled: boolean;
  totpSecret?: string;
  plan: 'free' | 'developer';
  subscriptionStatus: 'active' | 'trial' | 'expired' | 'cancelled';
  trialEndsAt: string;
  nextBillingDate: string;
  githubConnected: boolean;
  githubUsername?: string;
}

export interface ServerMetricPoint {
  time: string;
  cpu: number;
  ram: number;
  disk: number;
  networkIn: number;
  networkOut: number;
}

export interface ServerItem {
  id: string;
  name: string;
  ip: string;
  os: string;
  cpuCores: number;
  ramGb: number;
  diskGb: number;
  uptimeDays: number;
  status: 'online' | 'warning' | 'offline';
  cpuUsage: number;
  ramUsage: number;
  diskUsage: number;
  networkTrafficMb: number;
  region: string;
  provider: 'DigitalOcean' | 'Custom Server' | 'ServerWatch Cloud';
  createdAt: string;
  metricsHistory: {
    '1h': ServerMetricPoint[];
    '24h': ServerMetricPoint[];
    '7d': ServerMetricPoint[];
  };
}

export interface ProjectItem {
  id: string;
  name: string;
  framework: SupportedFramework;
  repoOwner: string;
  repoName: string;
  branch: string;
  status: DeploymentStatus;
  publicUrl: string;
  serverId: string;
  serverName: string;
  rootDir: string;
  buildCommand: string;
  outputDir: string;
  envVars: { key: string; value: string; isSecret: boolean }[];
  lastDeployedAt: string;
  autoDeploy: boolean;
  activeDeploymentsCount: number;
}

export interface DeploymentStep {
  name: string;
  status: 'completed' | 'in_progress' | 'pending' | 'failed';
  durationSec?: number;
}

export interface DeploymentRecord {
  id: string;
  projectId: string;
  projectName: string;
  commitSha: string;
  commitMessage: string;
  branch: string;
  status: DeploymentStatus;
  trigger: 'git push' | 'manual' | 'redeploy';
  startedAt: string;
  durationSec: number;
  steps: DeploymentStep[];
  buildLogs: string[];
  runtimeLogs: string[];
}

export interface NotificationItem {
  id: string;
  type: 'deploy' | 'server' | 'security' | 'billing' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  serverId?: string;
  serverName?: string;
  projectId?: string;
  severity: 'info' | 'success' | 'warning' | 'error';
}

export interface VPSPlan {
  id: string;
  name: string;
  vcpu: number;
  ramGb: number;
  ssdGb: number;
  bandwidthTb: number;
  priceMonthly: number;
  popular?: boolean;
  category: 'Standard' | 'CPU-Optimized' | 'Memory-Optimized';
}

export interface InvoiceItem {
  id: string;
  invoiceNumber: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Failed' | 'Pending';
  description: string;
  paymentMethod: string;
}

export interface GitHubRepoOption {
  id: string;
  owner: string;
  name: string;
  defaultBranch: string;
  branches: string[];
  detectedFramework: SupportedFramework | 'Unsupported';
  isSupported: boolean;
  stars: number;
  updatedAt: string;
  description: string;
}
