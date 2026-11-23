import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Navbar } from '../common/Navbar';
import {
  Server,
  Rocket,
  FolderGit2,
  Bell,
  Cpu,
  Database,
  ArrowRight,
  CheckCircle2,
  Terminal,
  ShieldCheck,
  Send,
  Zap,
  Globe,
  ChevronDown,
  ChevronUp,
  Layers,
  Code2,
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setActiveView, setAuthModalOpen, setAuthModalMode, isLoggedIn } = useApp();

  const [activeTech, setActiveTech] = useState<'next' | 'react' | 'node' | 'python' | 'static'>('next');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleGetStarted = () => {
    if (isLoggedIn) {
      setActiveView('dashboard');
    } else {
      setAuthModalMode('register');
      setAuthModalOpen(true);
    }
  };

  const handleViewPricing = () => {
    const el = document.getElementById('pricing');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const faqs = [
    {
      q: 'Що таке ServerWatch і чим він відрізняється від звичайних панелей?',
      a: 'ServerWatch — це сучасна DevOps SaaS-платформа, орієнтована на Vibe coders, розробників та фрилансерів. На відміну від громіздких cPanel чи складних Kubernetes, ServerWatch поєднує моніторинг інфраструктури (CPU, RAM, Uptime) та автоматичний деплой з GitHub за кілька кліків із нульовим часом простою.',
    },
    {
      q: 'Як працює 30-денний безкоштовний період Free Monitoring?',
      a: 'Ви можете підключити необмежену кількість власних серверів за допомогою однієї SSH-команди, налаштувати Telegram-сповіщення та стежити за системними графіками. Після закінчення 30 днів або для активації автодеплою з GitHub ви можете перейти на тариф Developer за $20/міс.',
    },
    {
      q: 'Як оплачується оренда серверів (VPS)?',
      a: 'Оренда VPS через наш маркетплейс DigitalOcean оплачується окремо від підписки на платформу згідно з обраною конфігурацією заліза (від $4/міс за базовий сервер до потужних рішень). Всі придбані сервери автоматично додаються у ваш кабінет із встановленим агентом.',
    },
    {
      q: 'Які технології та фреймворки підтримуються для деплою?',
      a: 'Ми підтримуємо Next.js (App Router та Pages), React / Vite, Node.js / Express, Python / Django, а також класичний Static HTML / CSS / JavaScript. Система автоматично аналізує репозиторій та підбирає оптимальну конфігурацію збірки.',
    },
    {
      q: 'Як працюють сповіщення через Telegram?',
      a: 'Ви прив\'язуєте свій Telegram-акаунт до нашого офіційного бота @ServerWatchBot. Бот сповістить вас, якщо навантаження CPU перевищить 85%, закінчиться місце на диску, сервер перейде в офлайн або в разі успішного/невдалого деплою коду.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#080a09] text-[#f4f6f5] flex flex-col selection:bg-[#20b76a] selection:text-black">
      {/* Top Navigation */}
      <Navbar />

      {/* 1. HERO SECTION */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 px-6 overflow-hidden">
        {/* Glow ambient background subtle */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#20b76a]/8 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-6xl mx-auto text-center space-y-6 relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151b17] border border-[#232f27] text-xs text-[#9eada4]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#20b76a]" />
            <span>Server Management & Automated CI/CD Platform</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-[1.1] text-balance">
            Manage your servers.{' '}
            <span className="text-[#20b76a]">Deploy your projects.</span>{' '}
            Stay in control.
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-[#9eada4] max-w-2xl mx-auto leading-relaxed text-balance">
            Контролюйте власні сервери, відстежуйте навантаження у реальному часі та публікуйте вебпроєкти з GitHub без складного DevOps.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <button
              onClick={handleGetStarted}
              className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-xl transition-all cursor-pointer shadow-lg hover:shadow-[#20b76a]/20 flex items-center justify-center gap-2"
            >
              <span>Почати безкоштовно (Get Started)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={handleViewPricing}
              className="w-full sm:w-auto px-6 py-3 text-sm font-medium text-white bg-[#151b17] hover:bg-[#1b231e] border border-[#232f27] rounded-xl transition-colors cursor-pointer"
            >
              Переглянути тарифи (View Pricing)
            </button>
          </div>

          {/* Trust points */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-[#63736a] font-mono">
            <span>✓ 30 днів Free Monitoring</span>
            <span>✓ Telegram Alert Bot</span>
            <span>✓ Vercel & Railway Experience</span>
            <span>✓ DigitalOcean VPS</span>
          </div>

          {/* Interactive Console / Dashboard Simulator Visual */}
          <div className="pt-10 max-w-5xl mx-auto">
            <div className="bg-[#151b17] border border-[#232f27] rounded-2xl shadow-2xl overflow-hidden text-left">
              {/* Window Bar */}
              <div className="bg-[#0d120f] px-4 py-3 border-b border-[#232f27] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  <span className="ml-2 text-xs font-mono text-[#63736a]">
                    serverwatch-cli — agent@production-fra-core: ~
                  </span>
                </div>
                <div className="text-xs font-mono text-[#20b76a] bg-[#20b76a]/10 px-2 py-0.5 rounded">
                  Status: 99.98% Uptime
                </div>
              </div>

              {/* Visual preview inner */}
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-[#080a09] border border-[#232f27] rounded-xl space-y-2">
                  <div className="text-xs text-[#63736a] uppercase font-mono">Server Health</div>
                  <div className="text-xl font-bold font-mono text-white">production-fra-core</div>
                  <div className="text-xs text-[#20b76a] font-mono">159.65.122.84 · Online</div>
                  <div className="pt-2 text-xs text-[#9eada4] font-mono">
                    CPU: 28% · RAM: 64% · Disk: 42%
                  </div>
                </div>

                <div className="p-4 bg-[#080a09] border border-[#232f27] rounded-xl space-y-2">
                  <div className="text-xs text-[#63736a] uppercase font-mono">Active Deployment</div>
                  <div className="text-xl font-bold font-mono text-white">saas-portal-web</div>
                  <div className="text-xs text-[#20b76a] font-mono">Next.js 15 · #3c8291a</div>
                  <div className="pt-2 text-xs text-[#9eada4] font-mono">
                    Zero-downtime routing active
                  </div>
                </div>

                <div className="p-4 bg-[#080a09] border border-[#232f27] rounded-xl space-y-2">
                  <div className="text-xs text-[#63736a] uppercase font-mono">Telegram Bot Alerts</div>
                  <div className="text-xl font-bold font-mono text-white">@pablo_devops</div>
                  <div className="text-xs text-[#29a9eb] font-mono">Channel Verified ✓</div>
                  <div className="pt-2 text-xs text-[#9eada4] font-mono">
                    Delay &lt; 800ms
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURES SECTION */}
      <section id="features" className="py-20 border-t border-[#232f27] px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#20b76a] font-mono">
              Core Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Все необхідне для контролю інфраструктури
            </h2>
            <p className="text-sm text-[#9eada4] max-w-xl mx-auto">
              ServerWatch позбавляє потреби налаштовувати Nginx, SSL сертифікати, systemd та писати складні CI/CD пайплайни.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* 1. Server Monitoring */}
            <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#20b76a]/10 border border-[#20b76a]/20 flex items-center justify-center text-[#20b76a]">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Server Monitoring</h3>
              <p className="text-xs text-[#9eada4] leading-relaxed">
                Повний моніторинг навантаження CPU, RAM, дискового простору та мережевого трафіку з графіками за 1 годину, 24 години та 7 днів.
              </p>
            </div>

            {/* 2. Automated Deployment */}
            <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#20b76a]/10 border border-[#20b76a]/20 flex items-center justify-center text-[#20b76a]">
                <Rocket className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Automated Deployment</h3>
              <p className="text-xs text-[#9eada4] leading-relaxed">
                6-кроковий надійний конвеєр: аналіз коду, ізольоване оточення, установка залежностей, збірка, запуск сервісу та миттєвий public URL.
              </p>
            </div>

            {/* 3. GitHub Integration */}
            <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#20b76a]/10 border border-[#20b76a]/20 flex items-center justify-center text-[#20b76a]">
                <FolderGit2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">GitHub Integration</h3>
              <p className="text-xs text-[#9eada4] leading-relaxed">
                Авторизація через GitHub OAuth, автоматичний аналіз структури репозиторію та тригери деплою при кожному push у вказану гілку.
              </p>
            </div>

            {/* 4. VPS Management */}
            <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#20b76a]/10 border border-[#20b76a]/20 flex items-center justify-center text-[#20b76a]">
                <Server className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">VPS Management</h3>
              <p className="text-xs text-[#9eada4] leading-relaxed">
                Придбання серверів у DigitalOcean в один клік безпосередньо у маркетплейсі з передвстановленим агентом та ОС Ubuntu 24.04.
              </p>
            </div>

            {/* 5. Real-time Notifications */}
            <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#20b76a]/10 border border-[#20b76a]/20 flex items-center justify-center text-[#20b76a]">
                <Send className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Real-time Telegram Alerts</h3>
              <p className="text-xs text-[#9eada4] leading-relaxed">
                Сповіщення про пікові навантаження та падіння серверів доставляються у ваш Telegram за лічені секунди через офіційного бота.
              </p>
            </div>

            {/* 6. Infrastructure Analytics */}
            <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#20b76a]/10 border border-[#20b76a]/20 flex items-center justify-center text-[#20b76a]">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Infrastructure Analytics</h3>
              <p className="text-xs text-[#9eada4] leading-relaxed">
                Історія навантажень, перевірка журналів помилок (Build Logs & Runtime Logs) та централізоване управління змінними середовища.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SUPPORTED TECHNOLOGIES */}
      <section id="technologies" className="py-20 border-t border-[#232f27] px-6 bg-[#0a0e0b]">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#20b76a] font-mono">
              Frameworks & Runtimes
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Підтримувані технології
            </h2>
            <p className="text-sm text-[#9eada4] max-w-xl mx-auto">
              ServerWatch розпізнає стек вашого репозиторію та самостійно налаштовує процес збірки
            </p>
          </div>

          {/* Interactive Technology Selector */}
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {[
              { id: 'next', label: 'Next.js' },
              { id: 'react', label: 'React / Vite' },
              { id: 'node', label: 'Node.js / Express' },
              { id: 'python', label: 'Python / Django' },
              { id: 'static', label: 'Static HTML / CSS / JS' },
            ].map((tech) => (
              <button
                key={tech.id}
                onClick={() => setActiveTech(tech.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTech === tech.id
                    ? 'bg-[#20b76a] text-black shadow-md'
                    : 'bg-[#151b17] border border-[#232f27] text-[#9eada4] hover:text-white'
                }`}
              >
                {tech.label}
              </button>
            ))}
          </div>

          {/* Technology Details Card */}
          <div className="max-w-3xl mx-auto bg-[#151b17] border border-[#232f27] rounded-2xl p-6 text-xs font-mono space-y-4">
            <div className="flex items-center justify-between border-b border-[#232f27] pb-3 font-sans">
              <span className="font-semibold text-white text-sm">
                Автоматична конфігурація для {activeTech === 'next' ? 'Next.js' : activeTech === 'react' ? 'React / Vite' : activeTech === 'node' ? 'Node.js / Express' : activeTech === 'python' ? 'Python / Django' : 'Static Web'}
              </span>
              <span className="text-[#20b76a] text-xs font-mono">Zero-Config Detected</span>
            </div>

            <div className="bg-[#080a09] border border-[#232f27] rounded-lg p-4 space-y-2 text-[#9eada4]">
              {activeTech === 'next' && (
                <>
                  <div># Next.js 15 App Router Detected</div>
                  <div>$ npm install --frozen-lockfile</div>
                  <div>$ npm run build &gt;&gt; .next/standalone</div>
                  <div className="text-[#20b76a]">✓ PM2 Cluster Mode Spawned on Port 3000</div>
                </>
              )}
              {activeTech === 'react' && (
                <>
                  <div># React 19 + Vite SPA Detected</div>
                  <div>$ npm ci</div>
                  <div>$ vite build --mode production</div>
                  <div className="text-[#20b76a]">✓ Static build mapped to /var/www/dist with Nginx Gzip</div>
                </>
              )}
              {activeTech === 'node' && (
                <>
                  <div># Node.js + Express TypeScript API Detected</div>
                  <div>$ npm ci</div>
                  <div>$ npm run build &gt;&gt; dist/index.js</div>
                  <div className="text-[#20b76a]">✓ Systemd service activated with automatic auto-restart</div>
                </>
              )}
              {activeTech === 'python' && (
                <>
                  <div># Python 3.12 / Django 5.1 Detected</div>
                  <div>$ python -m venv .venv &amp;&amp; pip install -r requirements.txt</div>
                  <div>$ python manage.py collectstatic --noinput</div>
                  <div>$ python manage.py migrate</div>
                  <div className="text-[#20b76a]">✓ Gunicorn WSGI workers active on 127.0.0.1:8000</div>
                </>
              )}
              {activeTech === 'static' && (
                <>
                  <div># Pure Static HTML/CSS/JavaScript Detected</div>
                  <div># No build step required</div>
                  <div className="text-[#20b76a]">✓ Instant Nginx HTTP/2 Edge caching deployed</div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section id="workflow" className="py-20 border-t border-[#232f27] px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#20b76a] font-mono">
              Simple 4-Step Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Як працює ServerWatch
            </h2>
            <p className="text-sm text-[#9eada4] max-w-xl mx-auto">
              Від першого підключення сервера до робочого онлайн-проєкту всього за кілька хвилин
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-5 space-y-3">
              <span className="text-2xl font-mono font-bold text-[#20b76a]">01</span>
              <h3 className="text-sm font-bold text-white">Connect your server</h3>
              <p className="text-xs text-[#9eada4]">
                Виконайте одну легку команду в SSH-терміналі або оберіть готовий VPS у маркетплейсі.
              </p>
            </div>

            <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-5 space-y-3">
              <span className="text-2xl font-mono font-bold text-[#20b76a]">02</span>
              <h3 className="text-sm font-bold text-white">Monitor infrastructure</h3>
              <p className="text-xs text-[#9eada4]">
                Отримуйте системні метрики CPU, пам'яті та сповіщення про перевантаження у Telegram.
              </p>
            </div>

            <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-5 space-y-3">
              <span className="text-2xl font-mono font-bold text-[#20b76a]">03</span>
              <h3 className="text-sm font-bold text-white">Connect GitHub repo</h3>
              <p className="text-xs text-[#9eada4]">
                Авторизуйтесь через GitHub та оберіть потрібний репозиторій і гілку для релізу.
              </p>
            </div>

            <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-5 space-y-3">
              <span className="text-2xl font-mono font-bold text-[#20b76a]">04</span>
              <h3 className="text-sm font-bold text-white">Deploy your project</h3>
              <p className="text-xs text-[#9eada4]">
                ServerWatch збирає проєкт, налаштовує безпеку та надає публічний live URL.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PRICING SECTION */}
      <section id="pricing" className="py-20 border-t border-[#232f27] px-6 bg-[#0a0e0b]">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#20b76a] font-mono">
              Transparent Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Прозорі тарифи без прихованих платежів
            </h2>
            <p className="text-sm text-[#9eada4] max-w-xl mx-auto">
              Почніть безкоштовно протягом 30 днів або розблокуйте автоматичні деплої з Developer тарифом
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Free Plan */}
            <div className="bg-[#151b17] border border-[#232f27] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs font-mono uppercase text-[#9eada4]">Тріальний період</span>
                <h3 className="text-xl font-bold text-white mt-1">Free Monitoring</h3>
                <div className="text-3xl font-bold font-mono text-white mt-2">
                  $0 <span className="text-xs text-[#63736a] font-normal">/ перші 30 днів</span>
                </div>
                <p className="text-xs text-[#9eada4] mt-3">
                  Для ознайомлення та базового контролю власних серверів.
                </p>

                <ul className="mt-6 space-y-3 text-xs text-white">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#20b76a] shrink-0" />
                    <span>Моніторинг власних серверів</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#20b76a] shrink-0" />
                    <span>Системні метрики (CPU, RAM, Disk)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#20b76a] shrink-0" />
                    <span>Telegram Notifications бот</span>
                  </li>
                  <li className="flex items-center gap-2 text-[#63736a]">
                    <span className="w-4 text-center">✕</span>
                    <span>Без автоматичного деплою</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={handleGetStarted}
                className="w-full py-2.5 text-xs font-semibold text-white bg-[#1b231e] hover:bg-[#232f27] border border-[#232f27] rounded-xl transition-colors cursor-pointer"
              >
                Почати Free 30 днів
              </button>
            </div>

            {/* Developer Plan */}
            <div className="bg-[#151b17] border-2 border-[#20b76a] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 relative shadow-xl">
              <span className="absolute -top-3 right-6 text-[10px] font-mono uppercase font-bold text-black bg-[#20b76a] px-3 py-0.5 rounded-full">
                Developer Plan
              </span>

              <div>
                <span className="text-xs font-mono uppercase text-[#20b76a] font-semibold">
                  Для розробників та Vibe Coders
                </span>
                <h3 className="text-xl font-bold text-white mt-1">Developer</h3>
                <div className="text-3xl font-bold font-mono text-white mt-2">
                  $20 <span className="text-xs text-[#63736a] font-normal">/ місяць (LiqPay)</span>
                </div>
                <p className="text-xs text-[#9eada4] mt-3">
                  Повноцінний автоматизований деплой та управління проєктами.
                </p>

                <ul className="mt-6 space-y-3 text-xs text-white">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#20b76a] shrink-0" />
                    <span>Усі можливості моніторингу серверів</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#20b76a] shrink-0" />
                    <span>Автоматичний деплой з GitHub за коммітом</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#20b76a] shrink-0" />
                    <span>Управління проєктами та публічними доменами</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#20b76a] shrink-0" />
                    <span>Історія деплоїв, повні build і runtime логи</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={handleGetStarted}
                className="w-full py-2.5 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-xl transition-colors cursor-pointer shadow-lg"
              >
                Активувати Developer Plan
              </button>
            </div>
          </div>

          <div className="p-4 bg-[#080a09] border border-[#232f27] rounded-xl text-center text-xs text-[#9eada4]">
            * Важливо: Оренда хмарних VPS оплачується окремо відповідно до тарифів постачальника інфраструктури (DigitalOcean).
          </div>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section id="faq" className="py-20 border-t border-[#232f27] px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#20b76a] font-mono">
              FAQ
            </span>
            <h2 className="text-3xl font-bold text-white tracking-tight">
              Поширені запитання
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-[#151b17] border border-[#232f27] rounded-xl overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left font-semibold text-sm text-white focus:outline-none cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-4 h-4 text-[#20b76a] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#63736a] shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs text-[#9eada4] leading-relaxed border-t border-[#232f27]/50 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-auto border-t border-[#232f27] py-12 px-6 bg-[#080a09]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#63736a]">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded bg-[#151b17] border border-[#232f27] flex items-center justify-center text-[#20b76a]">
              <Server className="w-3.5 h-3.5" />
            </div>
            <span className="text-white font-bold tracking-tight">ServerWatch</span>
            <span>·</span>
            <span>© 2026 ServerWatch Inc. Всі права захищено.</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => {
                const el = document.getElementById('features');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Documentation
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('faq');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('pricing');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <a
              href="https://t.me/ServerWatchBot"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#29a9eb] transition-colors flex items-center gap-1 text-[#9eada4]"
            >
              <Send className="w-3 h-3 text-[#29a9eb]" />
              <span>Telegram Bot</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
