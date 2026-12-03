# Global Citizen Solutions — Global Immigration & Mobility Platform

A production-grade, full-stack monorepo powering an international immigration, residency, and citizenship-by-investment advisory platform. Built with **Next.js 16 (App Router)**, **NestJS 11**, **Prisma ORM**, **PostgreSQL**, **Redis**, **Socket.IO**, and **Cloudflare R2**.

**Live Production:** [https://www.gcsworldwide.org](https://www.gcsworldwide.org)

---

## System Architecture

```mermaid
flowchart TB
    subgraph Client["Client Layer (Vercel)"]
        Web["Next.js 16 App Router\nReact 19 · Tailwind CSS v4 · Three.js 3D Globe"]
    end

    subgraph Edge["Security & Transport"]
        CORS["Strict CORS + Helmet CSP/HSTS"]
        Throttle["Multi-Tier Rate Limiting\n15/s · 60/10s · 200/min"]
        WS["Socket.IO Real-Time Gateway"]
    end

    subgraph API["Application Layer (Render — NestJS 11)"]
        Auth["Auth & RBAC\nJWT · Refresh Tokens · 2FA TOTP · Google OAuth"]
        Core["Domain Modules\nCountries · Cases · Eligibility · Scholarships · Investments"]
        Finance["Payments & Treasury\nWallet · Invoices · Wire Accounts · Crypto · Approvals"]
        AI["AI Concierge Engine\nCountry Knowledge · Pathway Recommender · Policy Registry"]
        Comms["Communications\nResend Branded Email · In-App Notifications · Audit Logs"]
    end

    subgraph Data["Persistence & External Services"]
        PG[("PostgreSQL (Neon)\nPrisma ORM")]
        Redis[("Redis (Upstash)\nCache & Sessions")]
        R2[("Cloudflare R2\nEncrypted Document Storage")]
        Resend["Resend Email API"]
        HF["Hugging Face Inference"]
    end

    Web <-->|HTTPS / REST| CORS --> Throttle --> Auth & Core & Finance & AI & Comms
    Web <-->|WebSockets| WS --> Core
    Auth & Core & Finance & AI & Comms <--> PG
    Auth & Core <--> Redis
    Core <--> R2
    Comms --> Resend
    AI --> HF
```

---

## Key Capabilities

### 1. Public Intelligence & Exploration
- **Interactive 3D Globe & Country Directory**: Explore 50+ destinations (including Europe, Americas, Asia-Pacific, Middle East, and Africa) with passport power rankings, safety, healthcare, education, living cost, and tax indices.
- **Side-by-Side Country Comparison**: Compare multiple jurisdictions across visa pathways, processing timelines, and living metrics.
- **Eligibility Engine & Scholarship Portal**: Dynamic eligibility scoring and curated international university scholarship matching.

### 2. Client & Consultant Portals
- **Role-Based Access Control (RBAC)**: Granular permissions across `SUPER_ADMIN`, `ADMIN`, `COMPLIANCE`, `CONSULTANT`, `FINANCE`, `SUPPORT`, `CONTENT_EDITOR`, `DOCUMENT_VERIFIER`, and `CLIENT`.
- **Case & Document Workspace**: End-to-end case milestone tracking, dynamic schema-driven forms, and secure document uploads backed by Cloudflare R2 presigned URLs.
- **Real-Time Messaging & Appointments**: Live WebSocket messaging via Socket.IO and consultation scheduling.

### 3. Treasury, Payments & Compliance
- **Multi-Rail Settlement**: Supports client wallets, bank wire transfers (with assigned wire accounts), PayPal, and cryptocurrency deposits (BTC, ETH, USDT TRC20, XRP) with admin verification workflows.
- **Immutable Audit Trail**: Every administrative action, payment approval, and outbound client communication is recorded in `AuditLog`.

### 4. Country-Aware AI Immigration Concierge
- Structured knowledge architecture combining country profiles, pathway recommendation logic, time-sensitive fee/timeline registries, and navigation dispatching.

### 5. Executive Admin Console (`/admin`)
- Full CRUD management for users, roles, countries, visa rules, cases, scholarships, payment methods, wire accounts, crypto wallets, and promotions.
- **Branded Email Dispatcher (`/admin/emails`)**: Compose and send responsive, branded HTML emails with live inbox preview, preset templates, recipient lookup, and dispatch history via Resend.

---

## Repository Structure

```text
global-immigration-platform/
├── .github/
│   └── workflows/
│       └── ci.yml                 # Automated CI pipeline (API tests/build + Web build)
├── apps/
│   ├── api/                       # NestJS 11 REST & WebSocket API
│   │   ├── prisma/
│   │   │   ├── schema.prisma      # Relational data model (PostgreSQL)
│   │   │   └── seed.ts            # Idempotent database seeder
│   │   ├── scripts/               # Operational scripts (e.g., admin bootstrap)
│   │   ├── src/
│   │   │   ├── admin/             # Admin CRUD, approvals, cases, documents, emails
│   │   │   ├── ai/                # AI concierge, knowledge base, pathway engine
│   │   │   ├── auth/              # JWT, Passport OAuth, 2FA, RBAC guards
│   │   │   ├── cases/             # Case lifecycle & milestone management
│   │   │   ├── countries/         # Country directory, rankings & visa rules
│   │   │   ├── documents/         # Cloudflare R2 / S3 document pipeline
│   │   │   ├── mail/              # Resend transactional & branded email service
│   │   │   ├── payments/          # Invoices, crypto sessions, wire settlements
│   │   │   ├── prisma/            # PrismaService lifecycle management
│   │   │   ├── real-time/         # Socket.IO WebSocket gateway
│   │   │   ├── redis/             # Redis client & caching layer
│   │   │   └── ...                # Analytics, appointments, eligibility, wallet
│   │   ├── test/                  # E2E test configuration
│   │   └── .env.example           # Backend environment variable template
│   └── web/                       # Next.js 16 App Router Frontend
│       ├── e2e/                   # Playwright end-to-end test suite
│       ├── public/                # Static brand assets
│       ├── src/
│       │   ├── app/               # Route groups: (public), (auth), (dashboard), admin, consultant
│       │   ├── components/        # Reusable UI primitives, 3D globe, payment modals
│       │   ├── data/              # Static geospatial & program datasets
│       │   └── lib/               # Axios API client, auth helpers, utilities
│       └── .env.example           # Frontend environment variable template
├── docker-compose.yml             # Local infrastructure (PostgreSQL, Redis, MinIO, ES)
├── package.json                   # Root monorepo orchestration scripts
└── render.yaml                    # Render Blueprint Infrastructure-as-Code
```

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS v4, Radix UI, Framer Motion, Three.js / `react-globe.gl`, Recharts, React Hook Form + Zod |
| **Backend** | NestJS 11, TypeScript 5.7, Prisma ORM 5, Passport (JWT & Google OAuth), Speakeasy (2FA), Helmet, `@nestjs/throttler`, Socket.IO |
| **Data & Storage** | PostgreSQL 16 (Neon), Redis 7 (Upstash), Cloudflare R2 (`@aws-sdk/client-s3`) |
| **Communications & AI** | Resend SDK, Hugging Face Inference |
| **Testing & DevOps** | Jest, Supertest, Playwright, GitHub Actions CI, Docker Compose, Vercel, Render |

---

## Local Development Setup

### Prerequisites
- **Node.js** `>= 20.x` (recommended: `22.x`)
- **Docker & Docker Compose** (for local PostgreSQL & Redis)

### 1. Clone & Start Local Infrastructure
```bash
git clone https://github.com/johnsonray1840-jpg/global-immigration-platform.git
cd global-immigration-platform
docker compose up -d postgres redis
```

### 2. Configure Environment Variables
```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
```
Update `apps/api/.env` with your local or cloud credentials (`DATABASE_URL`, `JWT_SECRET`, `RESEND_API_KEY`, etc.).

### 3. Install Dependencies & Initialize Database
```bash
npm --prefix apps/api install
npm --prefix apps/web install
npm run db:setup
```

### 4. Run Development Servers
In two terminals:
```bash
# Terminal 1 — NestJS API (http://localhost:3001)
npm run dev:api

# Terminal 2 — Next.js Web (http://localhost:3000)
npm run dev:web
```

### 5. Bootstrap an Admin Account (Optional)
```bash
ADMIN_EMAIL="admin@globalimmigration.com" ADMIN_PASSWORD="YourStrongPassword!" npx --prefix apps/api ts-node scripts/create-admin.ts
```

---

## Scripts & Verification

All common tasks can be run from the repository root:

| Command | Description |
| :--- | :--- |
| `npm run dev:api` | Start NestJS backend in watch mode |
| `npm run dev:web` | Start Next.js frontend dev server |
| `npm run build` | Compile both backend API and frontend production bundles |
| `npm run test:api` | Run Jest unit tests for the backend API |
| `npm run db:push` | Sync Prisma schema to the target PostgreSQL database |
| `npm run db:seed` | Seed countries, visa rules, universities, and scholarships |

---

## Security & Production Practices

- **Defense-in-Depth**: Helmet HTTP security headers, strict origin-validated CORS, global `ValidationPipe({ whitelist: true, transform: true })`, and multi-window rate limiting.
- **Secret Hygiene**: Zero hardcoded credentials in source control; all secrets are injected via environment variables with `.env.example` templates provided.
- **Health Checks**: Dedicated `GET /` and `GET /health` endpoints for zero-downtime cloud load balancer probes.
- **Automated CI**: GitHub Actions runs Prisma generation, Jest unit tests, and full production builds for both `apps/api` and `apps/web` on every push and pull request.
