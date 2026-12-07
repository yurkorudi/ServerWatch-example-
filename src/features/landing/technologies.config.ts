export type TechnologyId = 'next' | 'react' | 'node' | 'python' | 'static';

export interface Technology {
  readonly id: TechnologyId;
  readonly label: string;
  /** Terminal lines: `#` comment, `$` command. Terminal output stays in English. */
  readonly lines: readonly string[];
  readonly result: string;
}

export const TECHNOLOGIES: readonly Technology[] = [
  {
    id: 'next',
    label: 'Next.js',
    lines: ['# Next.js 15 App Router detected', '$ npm install --frozen-lockfile', '$ npm run build >> .next/standalone'],
    result: '✓ PM2 cluster mode spawned on port 3000',
  },
  {
    id: 'react',
    label: 'React / Vite',
    lines: ['# React 19 + Vite SPA detected', '$ npm ci', '$ vite build --mode production'],
    result: '✓ Static build mapped to /var/www/dist with Nginx gzip',
  },
  {
    id: 'node',
    label: 'Node.js / Express',
    lines: ['# Node.js + Express TypeScript API detected', '$ npm ci', '$ npm run build >> dist/index.js'],
    result: '✓ systemd service activated with automatic restart',
  },
  {
    id: 'python',
    label: 'Python / Django',
    lines: [
      '# Python 3.12 / Django 5.1 detected',
      '$ python -m venv .venv && pip install -r requirements.txt',
      '$ python manage.py collectstatic --noinput',
      '$ python manage.py migrate',
    ],
    result: '✓ Gunicorn WSGI workers active on 127.0.0.1:8000',
  },
  {
    id: 'static',
    label: 'Static HTML / CSS / JS',
    lines: ['# Pure static HTML/CSS/JavaScript detected', '# No build step required'],
    result: '✓ Instant Nginx HTTP/2 edge caching deployed',
  },
];
