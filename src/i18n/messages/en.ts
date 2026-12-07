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
    team: 'Team',
    docs: 'Docs',
    dashboard: 'Go to Dashboard',
    language: 'Language',
  },

  footer: {
    rights: 'All rights reserved.',
    docs: 'Documentation',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    followUs: 'Follow us',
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
    title: 'Everything you need to keep your infrastructure in check',
    description: `${BRAND.name} watches your servers, brings them back when they fall and ships your code from GitHub — no Nginx, systemd or CI/CD pipelines to configure.`,
    items: {
      monitoring: {
        title: 'Real-time monitoring',
        text: 'CPU, RAM, disk and network traffic for every server, with charts for the last hour, 24 hours and 7 days.',
        points: ['Online / warning / offline status', 'Search by IP and region'],
      },
      autoRecovery: {
        title: 'Auto-recovery',
        text: `When a server or service goes down, ${BRAND.name} brings it back by itself and tells you what happened.`,
        points: ['Restarts fallen services', 'Every save is counted in your account'],
      },
      agent: {
        title: 'One-command setup',
        text: 'The Add Server wizard gives you a single SSH command with a personal token that installs the lightweight agent.',
        points: ['Connection check right away', 'No inbound ports opened'],
      },
      deploy: {
        title: 'Deploy from GitHub',
        text: 'Pick a repository and branch — the stack is detected automatically and the project goes live at a public *.sw.app address.',
        points: ['Next.js, Vite, Express, Django, static', '6-step pipeline, auto-deploy on push'],
      },
      projects: {
        title: 'Project control',
        text: 'Environment variables with encrypted, masked secrets, build and runtime logs with live search, and one-click actions.',
        points: ['Deploy, redeploy, restart, stop', 'Clear warnings for unsupported repos'],
      },
      history: {
        title: 'Deployment history',
        text: 'A single log of every build across projects: status, duration, trigger and the full output.',
        points: ['Filter by Success / In progress / Failed', 'Full build logs'],
      },
      alerts: {
        title: 'Telegram alerts',
        text: `${BRAND.telegramBotHandle} reports outages, load spikes and deploy results within seconds. All alerts are also kept in the notification center.`,
        points: ['Server, deploy, security, billing', 'Link the bot with a 4-digit PIN'],
      },
      vps: {
        title: 'VPS marketplace',
        text: 'Rent a DigitalOcean server without leaving the site: it comes with Ubuntu 24.04 and the agent, and appears in My Servers.',
        points: ['Standard, CPU- and Memory-optimized', 'FRA1, AMS3, LON1, WAW1, NYC1, SGP1'],
      },
      security: {
        title: 'Security & access',
        text: 'Sign in with email, Telegram or Google, protect the account with TOTP two-factor auth and use API tokens for your CI/CD.',
        points: ['Google Authenticator 2FA', 'API tokens for integrations'],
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

  team: {
    eyebrow: 'Team',
    title: `The people behind ${BRAND.name}`,
    description: 'A small team building the tool we wanted for our own servers.',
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

  auth: {
    email: 'Email',
    password: 'Password',
    name: 'Full name',
    emailPlaceholder: 'you@company.com',
    namePlaceholder: 'Alex Smith',
    passwordHint: (min: number) => `At least ${min} characters.`,
    or: 'or',
    errors: {
      emailInvalid: 'Enter a valid email address.',
      passwordShort: (min: number) => `The password must be at least ${min} characters long.`,
      nameRequired: 'Enter your name.',
      termsRequired: 'Please accept the terms to continue.',
      invalid_credentials: 'Wrong email or password.',
      email_taken: 'An account with this email already exists.',
      telegram_auth_failed: 'Telegram sign-in failed. Please try again.',
      network: 'Connection problem. Please try again.',
    },
    login: {
      title: 'Welcome back',
      subtitle: `Sign in to your ${BRAND.name} account`,
      submit: 'Sign in',
      forgot: 'Forgot password?',
      noAccount: 'No account yet?',
      toRegister: 'Create one',
      telegram: 'Continue with Telegram',
      telegramNote: 'Telegram sign-in works on the production domain only.',
    },
    register: {
      title: 'Create your account',
      subtitle: '30 days of free monitoring, no card required',
      submit: 'Create account',
      termsPrefix: 'I agree to the',
      termsLink: 'Terms of Service',
      termsAnd: 'and the',
      privacyLink: 'Privacy Policy',
      hasAccount: 'Already have an account?',
      toLogin: 'Sign in',
    },
    reset: {
      title: 'Reset your password',
      subtitle: 'Enter the email you signed up with and we will send you a reset link.',
      submit: 'Send reset link',
      sentTitle: 'Check your inbox',
      sentText: (email: string) =>
        `If an account exists for ${email}, we have sent a link to reset the password. It is valid for 1 hour. Don’t forget to check the spam folder.`,
      backToLogin: 'Back to sign in',
      tryAnother: 'Use another email',
    },
    signOut: 'Sign out',
    account: 'Account',
    signIn: 'Log in',
    signUp: 'Sign up',
  },

  telegramLink: {
    title: 'Link your Telegram',
    subtitle: `Get server alerts from ${BRAND.telegramBotHandle} and sign in with Telegram.`,
    step: (current: number, total: number) => `Step ${current} of ${total}`,
    usernameLabel: 'Telegram username',
    usernamePlaceholder: 'your_nickname',
    usernameHint: 'Find it in Telegram → Settings. Without the “@”.',
    usernameInvalid: 'A username has 5–32 characters: Latin letters, digits and “_”.',
    sendPin: 'Send PIN',
    startBotFirst: `The bot can’t message you yet. Open ${BRAND.telegramBotHandle}, press Start and try again.`,
    openBot: 'Open the bot',
    pinLabel: 'PIN from the bot',
    pinSentTo: (username: string) => `We sent a 4-digit PIN to @${username} in Telegram.`,
    pinInvalid: 'Enter the 4 digits from the message.',
    verify: 'Confirm',
    resend: 'Send again',
    resendIn: (seconds: number) => `Send again in ${seconds} s`,
    changeUsername: 'Change username',
    errors: {
      invalid_pin: (attemptsLeft?: number) =>
        attemptsLeft === undefined ? 'Wrong PIN.' : `Wrong PIN. Attempts left: ${attemptsLeft}.`,
      expired: 'The PIN has expired. Request a new one.',
      too_many_attempts: 'Too many attempts. Request a new PIN.',
    },
    demoPin: (pin: string) => `Demo mode: there is no real bot, your PIN is ${pin}.`,
    successTitle: 'Telegram linked',
    successText: (username: string) => `Alerts will now come to @${username}.`,
    toAccount: 'Go to my account',
    skip: 'Skip for now',
  },

  account: {
    pageTitle: 'My account',
    greeting: (name: string) => `Hi, ${name}!`,
    memberFor: (days: number) =>
      days === 0 ? `You joined ${BRAND.name} today` : `You have been with ${BRAND.name} for ${days} ${days === 1 ? 'day' : 'days'}`,
    loadError: 'Couldn’t load your account data.',
    retry: 'Try again',
    stats: {
      servers: 'Servers',
      saves: `Saved by ${BRAND.name}`,
      savesHint: 'Times a server was brought back without you',
      alerts: 'Alerts in 30 days',
      deploys: 'Deploys in 30 days',
    },
    servers: {
      title: 'Your servers',
      empty: 'No servers yet. Connect the first one from the dashboard.',
      name: 'Name',
      region: 'Region',
      status: 'Status',
      uptime: 'Uptime',
      saves: 'Saves',
      statuses: { online: 'Online', warning: 'Warning', offline: 'Offline' },
      manage: 'Manage in dashboard',
    },
    plan: {
      title: 'Your plan',
      endsOn: (date: string) => `Free period until ${date}`,
      daysLeft: (days: number) => `${days} ${days === 1 ? 'day' : 'days'} left`,
      compare: 'Compare plans',
    },
    upgrade: {
      title: (plan: string, days: number) => `Try ${plan} free for ${days} days`,
      text: 'Unlimited projects, preview deploys, one-click rollback and 30-day logs. No card needed — after the trial you go back to your plan automatically.',
      cta: 'Activate for free',
      claimed: (plan: string) => `${plan} trial is active. Enjoy!`,
    },
    telegram: {
      title: 'Telegram',
      linked: (username: string) => `Linked to @${username}`,
      notLinked: 'Not linked — you won’t get alerts.',
      link: 'Link Telegram',
    },
    donate: {
      title: `Like ${BRAND.name}?`,
      text: 'We are a small team. A coffee helps us ship new features faster.',
      cta: 'Buy us a coffee',
      notConfigured: 'Donation link is not set up yet',
    },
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
    login: 'Sign in',
    register: 'Sign up',
    resetPassword: 'Reset password',
    linkTelegram: 'Link Telegram',
    account: 'My account',
  },

  notFound: {
    title: 'Page not found',
    text: 'The link may be outdated or contain a typo.',
    home: 'Back to home',
    docs: 'Documentation',
    pricing: 'Pricing',
    terminalError: (path: string) => `cd: ${path}: No such file or directory`,
    suggest: 'Try one of these instead:',
  },
};

export type Messages = typeof en;
