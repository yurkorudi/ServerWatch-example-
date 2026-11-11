# ServerWatch — Server Management & Automated Deployment Platform

> **Manage your servers. Deploy your projects. Stay in control.**

Сучасний вебінтерфейс SaaS-платформи для моніторингу серверної інфраструктури, управління віртуальними машинами (VPS) та автоматизованого розгортання вебпроєктів із GitHub без складного DevOps.

Розроблено відповідно до технічного завдання (ТЗ) з естетикою Dark UI, натхненною **Vercel** та **Railway** (`#080A09` Canvas, `#151B17` Surfaces, `#20B76A` Accent Green).

---

## 🚀 Основні розділи та функціональність

### 1. Публічна сторінка (Landing Page)
- **Hero-секція**: Позиціонування, заклик до дії (Get Started, View Pricing) та інтерактивна візуалізація термінала/метрик консолі.
- **Features**: Моніторинг серверів, автоматичний деплой, GitHub-інтеграція, VPS-маркетплейс, Telegram-сповіщення, аналітика інфраструктури.
- **Підтримувані технології**: Інтерактивний огляд Next.js, React / Vite, Node.js / Express, Python / Django, Static HTML/CSS/JS із демонстрацією параметрів збірки.
- **How It Works**: 4-кроковий пайплайн роботи з платформою.
- **Pricing**: Порівняння тарифів Free Monitoring (30 днів) та Developer ($20/міс).
- **FAQ & Footer**: Поширені запитання та швидкі навігаційні посилання.

### 2. Реєстрація, Авторизація та Безпека
- Вхід та реєстрація через Email/Password.
- Вхід в один клік через **Telegram** (`Telegram Login`) та **Google**.
- Прив'язка Telegram-бота `@ServerWatchBot` до профілю.
- Налаштування двофакторної автентифікації (**2FA**) через **TOTP** у **Google Authenticator**:
  - Генерація QR-коду та секретного ключа.
  - Верифікація 6-значного коду.
  - Обробка станів успіху, помилки та повторної спроби.

### 3. Dashboard (Робочий простір)
- **Загальна статистика**: Кількість серверів, активних проєктів, загальний аптайм (99.98%).
- **Системні метрики**: CPU Usage, RAM Usage, Disk Usage, Network Traffic.
- **Інтерактивні графіки телеметрії**: Перемикання часових інтервалів (1 година, 24 години, 7 днів) з плавною SVG-візуалізацією та тултіпами.
- **Швидкі дії (Quick Actions)**: `Add Server`, `New Project`, `Buy VPS`.
- Огляд підключених серверів, останніх деплоїв та сповіщень.

### 4. My Servers (Керування серверами)
- Список серверів у режимах **Сітка (Grid)** та **Таблиця (Table)**.
- Фільтрація за статусом (`online`, `warning`, `offline`) та пошук за IP/регіоном.
- **Add Server Wizard**: Генерація SSH-команди для встановлення легкого ServerWatch Agent із токеном та симуляція пінг-підтвердження.
- **Server Details Modal**: Розширені графіки навантаження, інформація про диски, ОС та дії: **Restart Server** і **Remove Server**.

### 5. GitHub Integration & Автоматичний деплой
- Підключення GitHub-акаунта та вибір репозиторію/гілки.
- **Автоматичний аналіз репозиторію**: Визначення фреймворку (Next.js, Vite, Express, Django) та параметрів збірки.
- **Обробка непідтримуваних репозиторіїв**: Зрозуміле попередження з переліком підтримуваних стеків.
- **6-етапний процес деплою**:
  1. *Repository Analysis*
  2. *Environment Setup*
  3. *Dependencies Installation*
  4. *Build*
  5. *Application Startup*
  6. *Deployment Completed* (генерація публічної адреси `*.sw.app`).
- **Project Details**:
  - Керування змінними середовища (`Environment Variables`) із шифруванням та маскуванням секретів.
  - **Build Logs** та **Runtime Logs** консоль із живим пошуком.
  - Дії: Deploy, Redeploy, Restart, Stop, Delete Project, Open Website.

### 6. Deployments
- Глобальний журнал усіх збірок із фільтрацією за статусом (`Success`, `In Progress`, `Failed`), тривалістю та переглядом повних логів.

### 7. Notifications
- Історія системних сповіщень із фільтрацією за типом (`server`, `deploy`, `security`, `billing`) та конкретним сервером.
- Позначення прочитаних та очищення списку.
- Індикатор зв'язку з Telegram-ботом.

### 8. Billing & Subscription (LiqPay)
- Тарифний статус: Free Monitoring (30 днів trial) vs Developer ($20/міс).
- **LiqPay Checkout Simulation**: Інтерактивне вікно оплати підписки банківською карткою з обробкою 3D Secure.
- Історія рахунків та квитанцій (Payment History).
- Зазначення окремої оплати за оренду VPS.

### 9. VPS Marketplace (DigitalOcean)
- Динамічний каталог конфігурацій: Standard Droplets, CPU-Optimized, Memory-Optimized.
- Вибір регіону: Frankfurt (FRA1), Amsterdam (AMS3), London (LON1), Warsaw (WAW1), New York (NYC1), Singapore (SGP1).
- ОС: Ubuntu 24.04 LTS (x86_64).
- Автоматичне розгортання та додавання придбаного сервера в **My Servers**.

### 10. Settings (Налаштування)
- Особисті дані (ім'я, email).
- Прив'язка/відв'язка Telegram.
- Керування TOTP 2FA.
- API-токени для інтеграції з CI/CD.

---

## 🛠 Технологічний стек

- **Frontend**: React 19, TypeScript, Vite
- **Стилізація**: Tailwind CSS v4, сучасні дизайн-токени (Dark Theme)
- **Іконки**: Lucide React
- **Анімації**: Плавні CSS micro-interactions та Motion
- **Стан**: React Context API з автоматичною персистентністю у `localStorage` та сервісним шаром mock API

---

## 💻 Інструкція із запуску проєкту

### Встановлення залежностей:
```bash
npm install
```

### Запуск у режимі розробки:
```bash
npm run dev
```
Додаток відкриється за адресою `http://localhost:3000`.

### Збірка для Production:
```bash
npm run build
```

### Перевірка типів та лінтинг:
```bash
npm run lint
```
