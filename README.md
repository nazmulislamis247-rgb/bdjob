# ApexVest Pro — Investment System Platform

A production-oriented **full-stack investment management system** blueprint with secure API design, scalable architecture, and a modern dashboard UI.

## Suggested Product Name

**ApexVest Pro** (professional, fintech-friendly, and brandable).

## Tech Stack Recommendation

### Frontend
- **Next.js 14 (App Router) + TypeScript**
- **Tailwind CSS + shadcn/ui** for modern responsive design
- **TanStack Query** for API state management
- **Zustand** for lightweight client state

### Backend
- **Node.js + Express + TypeScript**
- **Prisma ORM**
- **PostgreSQL**
- **Redis** for caching, rate-limit store, and queue coordination
- **BullMQ** for async jobs (profit distribution, email queue)
- **Node-cron** scheduler for daily automation

### Security & DevOps
- Helmet, CORS policy, CSRF, rate-limiting, Zod validation
- JWT access/refresh token with rotation
- Password hashing with Argon2
- Dockerized services (API, Web, Postgres, Redis, Nginx)

---

## Monorepo Structure

```txt
.
├─ apps/
│  ├─ api/                     # Express API + Prisma + Jobs
│  │  ├─ prisma/schema.prisma
│  │  └─ src/
│  │     ├─ app.ts
│  │     ├─ config/
│  │     ├─ middleware/
│  │     ├─ modules/
│  │     └─ jobs/
│  └─ web/                     # Next.js frontend
│     └─ src/
│        ├─ app/
│        ├─ components/
│        └─ lib/
├─ docs/
│  ├─ api-endpoints.md
│  ├─ database-schema.md
│  ├─ deployment-guide.md
│  └─ ui-layout.md
└─ README.md
```

---

## Core Features Covered

1. User authentication (register/login/email verify/forgot/reset/admin login)
2. Investment packages (Basic/Standard/Premium/VIP)
3. Deposit system (manual + automatic with proof and admin approval)
4. Withdraw system (limits, approval, statuses, history)
5. Investment bot (daily profit cron + transaction entries)
6. Daily checker (streak rewards + reset)
7. Free spin (1 spin/day random reward + history)
8. Daily tasks (rules + rewards + completion tracking)
9. User dashboard (balances, profits, stats)
10. Referral system (L1/L2 commissions)
11. Admin panel controls
12. Security best practices and protected REST API

---

## Quick Start (Scaffold)

```bash
# API
cd apps/api
npm install
npm run dev

# Web
cd ../web
npm install
npm run dev
```

> Environment variables should be configured before running production workloads.

---

## What this scaffold provides
- Production-grade architecture and data model
- API route map and module boundaries
- Security middleware setup patterns
- Job/cron structure for profit distribution and daily systems
- Responsive dashboard UI structure for web app
- Deployment blueprint for scaling
