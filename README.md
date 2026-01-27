# 💳 Personal Budget Tracker
**A production-ready full-stack application for personal finance management**

> A modern budgeting and expense-tracking platform built with a Laravel backend and a React frontend, designed to help users track income, manage expenses, plan budgets, and understand spending behavior through analytics.

---

## 🌟 Why This Project Matters
Personal finance tools often fail because they are either too complex or too limited.
This project focuses on **clarity, performance, and real-world usability**, applying backend engineering principles commonly used in production SaaS systems.

This project demonstrates my ability to:
- Build scalable backend APIs using Laravel
- Design clean database schemas with migrations
- Implement secure authentication and authorization
- Structure a maintainable full-stack architecture
- Think beyond CRUD and focus on real user problems

---

## 🚀 Features

### Core Functionality
- 📈 Expense Tracking – Log and categorize daily expenses
- 💰 Income Management – Track multiple income sources
- 🎯 Budget Planning – Monthly budgets with progress indicators
- 📊 Analytics Dashboard – Spending insights and trends
- 🔔 Notifications – Overspending and reminder alerts

### User Experience
- 📱 Fully responsive (desktop, tablet, mobile)
- 🌙 Light / Dark mode
- ⚡ Real-time balance updates
- 📤 Export financial data (CSV / PDF)

### Security & Reliability
- 🔐 Secure authentication
- 🔒 Password hashing
- 🛡️ Request validation & centralized error handling
- 🚀 Optimized database queries

---

## 🏗️ System Architecture

```text
personal-budget-tracker/
├── personal-budget-tracker-saas-back/     # Laravel Backend
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   └── Middleware/
│   │   ├── Models/
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   ├── routes/
│   │   ├── api.php
│   │   └── web.php
│   ├── config/
│   └── artisan
│
├── personal-budget-tracker-saas-front/    # React Frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   └── package.json
│
├── docker-compose.yml
├── README.md
└── .gitignore
```

---

## 🛠️ Tech Stack

### Backend
- Laravel
- PHP 8+
- MySQL / PostgreSQL
- Eloquent ORM
- Laravel Migrations & Seeders
- Laravel Sanctum / JWT

### Frontend
- React
- Axios
- Chart.js
- Context API
- CSS Modules / Tailwind CSS

### DevOps & Tooling
- Docker & Docker Compose
- GitHub Actions (CI/CD)
- Environment-based configuration

---

## 🚦 Getting Started

### Prerequisites
- PHP 8+
- Composer
- Node.js
- MySQL or PostgreSQL

---

### Backend Setup

```bash
cd personal-budget-tracker-saas-back
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

---

### Frontend Setup

```bash
cd personal-budget-tracker-saas-front
npm install
npm run dev
```

---

## 🔐 Environment Variables (Backend)

```env
APP_NAME=BudgetTracker
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=budget_tracker
DB_USERNAME=root
DB_PASSWORD=

SANCTUM_STATEFUL_DOMAINS=localhost
```

---

## 📖 API Overview

### Authentication
```text
POST   /api/register
POST   /api/login
GET    /api/user
```

### Transactions
```text
GET    /api/transactions
POST   /api/transactions
PUT    /api/transactions/{id}
DELETE /api/transactions/{id}
```

### Budgets
```text
GET    /api/budgets
POST   /api/budgets
PUT    /api/budgets/{id}
```

---

## 🧪 Testing

```bash
php artisan test
```

---

## 📈 Deployment
- Backend deployable on Render / Railway / VPS
- Frontend deployable on Vercel / Netlify
- Docker-ready for production environments

---

## 👨‍💻 Author
**Sifan Geremu**
Full-Stack Software Engineer

> Built with a focus on backend clarity, scalable architecture, and real-world problem solving.

---

## 📄 License
MIT License
