import { BRAND } from '../../config/brand';
import type {
  FeatureGroupId,
  FeatureRowId,
  PlanCopy,
  PlanId,
  SupportLevel,
} from '../../features/pricing/pricing.types';

// Typed records: TypeScript fails if a plan, row or level is missing.
const plans: Record<PlanId, PlanCopy> = {
  free: {
    name: 'Free Monitoring',
    audience: 'Trial period',
    description: 'Try monitoring your own servers at no cost.',
    highlights: ['Up to 3 servers', 'CPU, RAM, Disk, Network metrics', 'Telegram alerts', '24-hour metrics history'],
    cta: 'Start 30 days free',
  },
  starter: {
    name: 'Starter',
    audience: 'For side projects',
    description: 'First auto-deploys from GitHub for small projects.',
    highlights: ['Up to 5 servers', 'Auto-recovery of fallen servers', '3 auto-deployed projects', '1 custom domain with SSL'],
    cta: 'Choose Starter',
  },
  developer: {
    name: 'Developer',
    audience: 'For developers & vibe coders',
    description: 'Full automated deployment and project management.',
    highlights: ['Up to 15 servers', 'Unlimited projects', 'Preview deploys for pull requests', 'One-click rollback', 'Build and runtime logs for 30 days'],
    cta: 'Activate Developer',
  },
  team: {
    name: 'Team',
    audience: 'For studios & teams',
    description: 'Work on infrastructure together with access control.',
    highlights: ['Unlimited servers', 'Up to 10 team members', 'Access roles and audit log', 'Logs for 90 days', 'Priority support'],
    cta: 'Choose Team',
  },
};

const featureGroups: Record<FeatureGroupId, string> = {
  monitoring: 'Monitoring',
  deploy: 'Deployment',
  domains: 'Domains',
  team: 'Team & support',
};

const featureRows: Record<FeatureRowId, string> = {
  servers: 'Servers',
  checkInterval: 'Check interval',
  metricsHistory: 'Metrics history',
  telegramAlerts: 'Telegram alerts',
  autoRecovery: 'Automatic server recovery',
  customThresholds: 'Custom alert thresholds',
  autoDeployProjects: 'Auto-deployed projects',
  previewDeploys: 'Preview deploys for PRs',
  rollback: 'One-click rollback',
  logRetention: 'Log retention',
  subdomain: 'Free *.sw.app subdomain',
  customDomains: 'Custom domains + SSL',
  members: 'Team members',
  rolesAudit: 'Access roles & audit log',
  support: 'Support',
};

const supportLevels: Record<SupportLevel, string> = { docs: 'Docs', email: 'Email', priority: 'Priority' };

/**
 * English — the default language and the source of truth for the dictionary shape.
 * `uk.ts` is typed as `Messages`, so a missing translation fails the build.
 */
export const en = {
  nav: {
    features: 'Features',
    technologies: 'Technologies',
    workflow: 'How It Works',
    pricing: 'Pricing',
    faq: 'FAQ',
    docs: 'Docs',
    dashboard: 'Go to Dashboard',
    language: 'Language',
  },

  footer: {
    rights: 'All rights reserved.',
    docs: 'Documentation',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    telegramBot: 'Telegram Bot',
  },

  hero: {
    badge: 'Server Management & Automated CI/CD Platform',
    titleStart: 'Manage your servers.',
    titleAccent: 'Deploy your projects.',
    titleEnd: 'Stay in control.',
    subtitle:
      'Watch your own servers, track load in real time and ship web projects from GitHub without complex DevOps.',
    primaryCta: 'Get started free',
    secondaryCta: 'View pricing',
    trustPoints: ['30 days of free monitoring', 'Telegram alert bot', 'Auto-recovery of servers', 'DigitalOcean VPS'],
  },

  features: {
    eyebrow: 'Core Capabilities',
    title: 'Everything you need to stay in control of your infrastructure',
    description: `${BRAND.name} saves you from configuring Nginx, SSL certificates and systemd or writing complex CI/CD pipelines.`,
    items: {
      monitoring: {
        title: 'Server Monitoring',
        text: 'CPU, RAM, disk and network load with charts for the last hour, 24 hours and 7 days.',
      },
      deploy: {
        title: 'Automated Deployment',
        text: 'A reliable 6-step pipeline: code analysis, isolated environment, dependencies, build, start and an instant public URL.',
      },
      github: {
        title: 'GitHub Integration',
        text: 'Sign in with GitHub OAuth, automatic repository analysis and a new deploy on every push to the chosen branch.',
      },
      vps: {
        title: 'VPS Management',
        text: 'Buy a DigitalOcean server in one click right in the marketplace, with the agent and Ubuntu 24.04 preinstalled.',
      },
      alerts: {
        title: 'Real-time Telegram Alerts',
        text: 'Load spikes and server outages reach your Telegram within seconds through the official bot.',
      },
      analytics: {
        title: 'Infrastructure Analytics',
        text: 'Load history, build and runtime logs, and one place to manage environment variables.',
      },
    },
  },

  technologies: {
    eyebrow: 'Frameworks & Runtimes',
    title: 'Supported technologies',
    description: `${BRAND.name} detects your repository stack and configures the build on its own.`,
    configuredFor: (stack: string) => `Automatic configuration for ${stack}`,
    detected: 'Zero-config detected',
  },

  workflow: {
    eyebrow: 'Simple 4-Step Workflow',
    title: `How ${BRAND.name} works`,
    description: 'From connecting the first server to a live project in just a few minutes.',
    steps: [
      { title: 'Connect your server', text: 'Run one lightweight command over SSH or pick a ready VPS in the marketplace.' },
      { title: 'Monitor infrastructure', text: 'Get CPU and memory metrics and overload alerts in Telegram.' },
      { title: 'Connect a GitHub repo', text: 'Sign in with GitHub and choose the repository and branch to release.' },
      { title: 'Deploy your project', text: `${BRAND.name} builds the project, secures it and gives you a public live URL.` },
    ],
  },

  pricing: {
    eyebrow: 'Transparent Pricing',
    title: 'A plan for any scale',
    description: 'Start free for 30 days and move to a paid plan when you need auto-deploy, domains or a team.',
    periodLabel: 'Billing period',
    periods: { monthly: 'Monthly', yearly: 'Yearly' },
    perMonth: '/ month',
    trialSuffix: (days: number) => `/ first ${days} days`,
    billedYearly: (amount: string) => `${amount} billed yearly`,
    featuredBadge: 'Most popular',
    compareShow: 'Compare all features',
    compareHide: 'Hide comparison',
    featuresColumn: 'Features',
    yes: 'Yes',
    no: 'No',
    plans,
    groups: featureGroups,
    rows: featureRows,
    support: supportLevels,
    footnote: '* Cloud VPS rental is billed separately at the infrastructure provider’s rates (DigitalOcean). Subscriptions are paid via LiqPay.',
    units: {
      unlimited: 'Unlimited',
      seconds: (n: number) => `${n} s`,
      hours: (n: number) => `${n} h`,
      days: (n: number) => `${n} ${n === 1 ? 'day' : 'days'}`,
    },
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Frequently asked questions',
    askAssistant: 'Didn’t find the answer? Ask the assistant in the bottom-right corner.',
  },

  assistant: {
    title: `${BRAND.name} Assistant`,
    subtitle: 'Answers from the documentation',
    open: 'Open chat with the assistant',
    close: 'Close chat',
    placeholder: 'Your question…',
    send: 'Send',
    typing: 'Assistant is typing',
    welcome: `Hi! I can answer questions about ${BRAND.name}: plans, deployment, servers and alerts. Pick a question below or type your own.`,
    greeting: `Hi! I’m the ${BRAND.name} assistant. Ask me about plans, GitHub deploys, connecting a server or Telegram alerts.`,
    fallback: `I couldn’t find an exact answer. Check the documentation or write to support: ${BRAND.telegramBotHandle} or ${BRAND.supportEmail}.`,
    learnMore: 'Learn more',
    fallbackLink: 'Open documentation',
    error: 'Couldn’t get an answer. Please try again a bit later.',
  },

  content: {
    tableOfContents: 'Contents',
    updated: 'Updated',
  },

  pageTitles: {
    docs: 'Documentation',
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
    notFound: 'Page not found',
  },

  notFound: {
    title: 'Page not found',
    text: 'The link may be outdated or contain a typo.',
    home: 'Back to home',
  },
};

export type Messages = typeof en;
