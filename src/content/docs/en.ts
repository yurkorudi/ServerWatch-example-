import { BRAND } from '../../config/brand';
import type { ContentDocument } from '../content.types';

export const docsEn: ContentDocument = {
  eyebrow: 'Documentation',
  title: `${BRAND.name} documentation`,
  intro:
    'A short guide: how to connect a server, deploy a project from GitHub and set up alerts. Everything is done from your account, no manual DevOps setup needed.',
  updatedAt: 'December 7, 2026',
  sections: [
    {
      id: 'quick-start',
      title: 'Quick start',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            'Sign up — you get 30 days of the Free Monitoring plan, no card required.',
            'Connect your own server or buy a VPS in the built-in marketplace.',
            'Link Telegram to receive alerts.',
            'For auto-deploy, choose Starter or higher and connect GitHub.',
          ],
        },
      ],
    },
    {
      id: 'connect-server',
      title: 'Connecting a server',
      blocks: [
        {
          kind: 'paragraph',
          text: `Monitoring works through the lightweight ${BRAND.name} agent. It sends CPU, RAM, disk and network metrics over HTTPS and opens no inbound ports.`,
        },
        {
          kind: 'list',
          items: [
            'Supported OS: Ubuntu 22.04 / 24.04 LTS, Debian 12.',
            'Requires sudo access and outbound connections on port 443.',
            'The agent uses less than 30 MB of memory.',
          ],
        },
        {
          kind: 'paragraph',
          text: 'In My Servers, click Add Server and copy your personal token. Then download the script on the server, review it and run it:',
        },
        {
          kind: 'code',
          code: 'curl -fsSL https://agent.serverwatch.io/install.sh -o install.sh\nless install.sh\nsudo SW_TOKEN=<your_token> bash install.sh',
        },
        {
          kind: 'note',
          text: 'The agent token is a secret. Never publish it in repositories or chats. If the token may have leaked, reissue it in the server settings.',
        },
      ],
    },
    {
      id: 'deploy',
      title: 'Deploying from GitHub',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            'Projects → New Project → Connect GitHub.',
            'Choose the repository and branch (usually main).',
            'Check the detected build command and output folder.',
            'Add environment variables and click Deploy.',
          ],
        },
        {
          kind: 'paragraph',
          text: 'After the first deploy, every push to the chosen branch starts a new build. The pipeline has 6 stages: repository analysis, environment setup, dependency install, build, start and publishing.',
        },
        {
          kind: 'list',
          items: [
            'Next.js — npm run build, started with next start.',
            'React / Vite — npm run build, static dist folder.',
            'Node.js / Express — npm install, started with npm start.',
            'Python / Django — pip install -r requirements.txt, served with gunicorn.',
            'Static HTML / CSS / JS — no build, the repository root is published.',
          ],
        },
        {
          kind: 'note',
          text: 'On Developer and Team plans every pull request gets its own preview deploy, and any previous version can be restored in one click.',
        },
      ],
    },
    {
      id: 'env-vars',
      title: 'Environment variables',
      blocks: [
        {
          kind: 'paragraph',
          text: 'Variables are added in the project settings. Mark API keys, database passwords and tokens as “secret”: such values are stored encrypted, hidden in the interface and never printed to logs.',
        },
        { kind: 'paragraph', text: 'Changes take effect after the next deploy (Redeploy).' },
      ],
    },
    {
      id: 'domains',
      title: 'Domains and SSL',
      blocks: [
        { kind: 'paragraph', text: 'Every project gets an address like project-name.sw.app.' },
        {
          kind: 'list',
          ordered: true,
          items: [
            'Open the project → Domains → Add Domain.',
            'In your domain’s DNS, create a CNAME record pointing to the project’s *.sw.app address.',
            'Once DNS is verified, the SSL certificate is issued automatically.',
          ],
        },
      ],
    },
    {
      id: 'notifications',
      title: 'Telegram alerts',
      blocks: [
        {
          kind: 'paragraph',
          text: `Telegram is linked right after registration (you can skip it and do it later from your account):`,
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            `Open ${BRAND.telegramBotHandle} and press Start — otherwise the bot can’t message you.`,
            'On the site, enter your Telegram username (without “@”).',
            'The bot sends you a 4-digit PIN. Type it on the site — the PIN is valid for 10 minutes, 5 attempts.',
          ],
        },
        { kind: 'paragraph', text: 'After that you can also sign in with the “Log in with Telegram” button. The bot will alert you when:' },
        {
          kind: 'list',
          items: [
            'The server has been unreachable for more than 2 minutes.',
            'CPU load stays above 85% for 5 minutes.',
            'Less than 10% of disk space is left.',
            'A deploy finished successfully or with an error.',
          ],
        },
        { kind: 'paragraph', text: 'On paid plans thresholds can be changed for each server separately.' },
      ],
    },
    {
      id: 'billing',
      title: 'Plans and payment',
      blocks: [
        {
          kind: 'paragraph',
          text: 'Subscriptions are paid by card via LiqPay monthly or yearly. You can cancel auto-renewal in Billing — access stays until the end of the paid period. VPS rental is billed separately.',
        },
      ],
    },
    {
      id: 'support',
      title: 'Support',
      blocks: [
        {
          kind: 'list',
          items: [
            `Telegram: ${BRAND.telegramBotHandle}.`,
            `Email: ${BRAND.supportEmail}.`,
            'Quick answers — in the assistant chat on the website.',
          ],
        },
      ],
    },
  ],
};
