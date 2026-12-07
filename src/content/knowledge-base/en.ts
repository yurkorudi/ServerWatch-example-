import { BRAND } from '../../config/brand';
import type { KnowledgeCopy } from './entries';

export const knowledgeEn: KnowledgeCopy = {
  'what-is': {
    question: `What is ${BRAND.name} and how is it different from regular control panels?`,
    answer: `${BRAND.name} is a DevOps SaaS platform for developers, freelancers and vibe coders. Unlike bulky cPanel or complex Kubernetes, it combines infrastructure monitoring (CPU, RAM, uptime) with automatic deploys from GitHub in a few clicks.`,
    keywords: ['servision', 'what is', 'platform', 'panel', 'cpanel', 'differ', 'why'],
  },
  trial: {
    question: 'How does the 30-day free period work?',
    answer:
      'After signing up you use the Free Monitoring plan for 30 days at no cost: up to 3 servers, metrics and Telegram alerts. No card is needed for the trial. For auto-deploy from GitHub, move to Starter, Developer or Team.',
    keywords: ['trial', 'free', 'try', 'test', '30 days'],
    linkLabel: 'Compare plans',
  },
  'auto-recovery': {
    question: 'What happens if my server goes down?',
    answer: `The ${BRAND.name} agent notices within seconds, tries to restart the failed services or the server itself and sends you a report in Telegram. Your account shows how many times ${BRAND.name} brought your server back without you. Auto-recovery is available from the Starter plan.`,
    keywords: ['down', 'crash', 'fail', 'fell', 'offline', 'unreachable', 'restart', 'recover', 'outage'],
    linkLabel: 'About features',
  },
  vps: {
    question: 'How is server (VPS) rental billed?',
    answer:
      'DigitalOcean VPS rental is billed separately from the subscription, according to the chosen configuration (from $4/mo). A purchased server appears in your account automatically with the agent already installed.',
    keywords: ['vps', 'digitalocean', 'rent', 'droplet', 'hardware', 'buy server'],
  },
  frameworks: {
    question: 'Which technologies and frameworks are supported for deployment?',
    answer:
      'Next.js, React / Vite, Node.js / Express, Python / Django and static HTML / CSS / JS sites. The system analyzes the repository and picks the build command on its own.',
    keywords: ['technolog', 'framework', 'next', 'react', 'vite', 'node', 'express', 'python', 'django', 'stack', 'support', 'language'],
    linkLabel: 'Deployment docs',
  },
  telegram: {
    question: 'How do Telegram alerts work?',
    answer: `Link your account to the ${BRAND.telegramBotHandle} bot: enter your username and the 4-digit PIN the bot sends you. After that the bot tells you when CPU exceeds the threshold, disk space runs low, a server goes offline or a deploy finishes.`,
    keywords: ['telegram', 'alert', 'notif', 'bot', 'message', 'connect', 'link', 'pin'],
    linkLabel: 'Alert settings',
  },
  plans: {
    question: 'What plans are there and how much do they cost?',
    answer:
      'Free Monitoring — $0 for 30 days, Starter — $9/mo, Developer — $20/mo, Team — $49/mo. With yearly billing you pay for 10 months instead of 12. Payments go through LiqPay.',
    keywords: ['plan', 'price', 'pricing', 'cost', 'how much', 'starter', 'developer', 'team', 'yearly', 'annual'],
    linkLabel: 'Go to pricing',
  },
  payment: {
    question: 'How do I pay for a subscription and can I get a refund?',
    answer:
      'Subscriptions are paid by card via LiqPay; card data is handled by LiqPay and never stored by us. You can cancel auto-renewal any time in Billing. Refund terms are described in the public offer.',
    keywords: ['pay', 'liqpay', 'card', 'refund', 'cancel', 'invoice', 'billing', 'money'],
    linkLabel: 'Terms of Service',
  },
  deploy: {
    question: 'How do I deploy a project from GitHub?',
    answer:
      'Connect GitHub in your account, choose the repository and branch, check the build command and environment variables and click Deploy. After that every push to the branch starts a new deploy automatically.',
    keywords: ['deploy', 'github', 'repo', 'branch', 'push', 'publish', 'ship', 'release'],
    linkLabel: 'Step-by-step guide',
  },
  'connect-server': {
    question: 'How do I connect my own server?',
    answer:
      'In My Servers, click Add Server — you get a command that installs the agent. Run it on the server (Ubuntu 22.04/24.04 or Debian 12) and it shows up in your account within a minute.',
    keywords: ['connect', 'server', 'agent', 'install', 'add server', 'ssh', 'ubuntu', 'debian'],
    linkLabel: 'How to connect a server',
  },
  domains: {
    question: 'Can I use my own domain?',
    answer:
      'Yes. Every project gets a *.sw.app address, and on Starter and above you can add your own domain: create a CNAME record and the SSL certificate is issued automatically.',
    keywords: ['domain', 'connect', 'dns', 'cname', 'ssl', 'https', 'certificate', 'address'],
    linkLabel: 'Domains in the docs',
  },
  security: {
    question: 'How are my data and secrets protected?',
    answer:
      'Environment variables marked as “secret” are stored encrypted and never get into build logs. Two-factor authentication (TOTP) is available for signing in.',
    keywords: ['secur', 'secret', 'protect', 'encrypt', 'env', 'variable', '2fa', 'totp', 'password', 'data', 'privacy'],
    linkLabel: 'Privacy Policy',
  },
  team: {
    question: 'Can I work as a team?',
    answer: 'Yes, on the Team plan you can invite up to 10 members, assign them roles and view the audit log.',
    keywords: ['team', 'member', 'colleague', 'role', 'access', 'invite'],
    linkLabel: 'Team plan',
  },
  support: {
    question: 'How do I contact support?',
    answer: `Write to our Telegram bot ${BRAND.telegramBotHandle} or to ${BRAND.supportEmail}. Team plan customers get priority replies.`,
    keywords: ['support', 'contact', 'help', 'email', 'mail', 'human', 'operator'],
    linkLabel: 'Documentation',
  },
};
