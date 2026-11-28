# Claim Investigation Agency Website

Public-facing website and REST API architecture for an independent Claim Investigation Agency.

> **Scope & Domain Boundary:** This repository is strictly a **public-facing agency website** (service showcase, credibility, case studies, compliance overview, and confidential inquiry intake) — **not** a SaaS product, admin panel, CRM, client portal, or case management software.

## Tech Stack

- **Frontend (`frontend/`)**: Next.js (App Router), React, TypeScript, Tailwind CSS, GSAP, Framer Motion, Lucide React
- **Backend (`backend/`)**: Node.js, Express.js, TypeScript, REST APIs, Zod validation, Helmet, CORS
- **Database (`backend/prisma/`)**: PostgreSQL + Prisma ORM

## Project Structure

```text
DNA-WEBSITE/
├── frontend/                   # Independent Next.js App Router application
│   ├── src/
│   │   ├── app/                # App Router pages (/, /services, /about, /contact)
│   │   ├── components/         # Layout, GSAP/Framer Motion wrappers, inquiry form
│   │   ├── data/               # Static fallback agency content
│   │   ├── lib/                # Typed REST API client & environment helpers
│   │   └── types/              # Frontend TypeScript domain interfaces
│   ├── .env.example
│   ├── .env.local
│   ├── next.config.ts
│   ├── tsconfig.json
│   └── package.json
├── backend/                    # Independent Express + TypeScript + Prisma API
│   ├── prisma/
│   │   ├── schema.prisma       # PostgreSQL models (services, case studies, FAQs, inquiries)
│   │   └── seed.ts             # Public agency content seeder
│   ├── src/
│   │   ├── config/             # Environment validation & Prisma client singleton
│   │   ├── controllers/        # HTTP route controllers
│   │   ├── middleware/         # Validation, 404, and centralized error handling
│   │   ├── routes/             # REST endpoints (/api/health, /api/public/*, /api/inquiries)
│   │   ├── services/           # Business & Prisma query logic
│   │   ├── types/              # API response types
│   │   ├── utils/              # Async route handler wrapper
│   │   ├── app.ts              # Express app factory
│   │   └── server.ts           # HTTP server & graceful shutdown
│   ├── .env.example
│   ├── .env
│   ├── tsconfig.json
│   └── package.json
├── docs/
│   └── architecture.md         # Architecture, API contracts, and independence guarantees
├── .gitignore
└── package.json                # Root orchestration scripts (optional convenience wrapper)
```

## Prerequisites

- Node.js 20+ (tested on Node v22)
- npm 10+
- PostgreSQL 15+ running locally (or accessible via `DATABASE_URL`)

## Setup & Running Independently

### 1. Backend API (`backend/`)

```bash
cd backend
npm install
cp .env.example .env   # Already pre-created for local development; update DATABASE_URL if needed
npm run db:generate
npm run db:migrate     # Applies schema to PostgreSQL
npm run db:seed        # Optional: seeds public services, case studies, and FAQs
npm run dev            # Starts Express API on http://localhost:5000
```

Independent production build & run:

```bash
cd backend
npm run typecheck
npm run build
npm start
```

### 2. Frontend Website (`frontend/`)

```bash
cd frontend
npm install
cp .env.example .env.local   # Already pre-created for local development
npm run dev                  # Starts Next.js on http://localhost:3000
```

Independent production build & run:

```bash
cd frontend
npm run typecheck
npm run lint
npm run build
npm start
```

### 3. Root Convenience Commands (Optional)

From the repository root:

```bash
npm install            # Installs root concurrently helper
npm run dev            # Runs frontend (3000) and backend (5000) together
npm run typecheck      # Typechecks both apps separately
npm run build          # Builds both apps separately
```

## REST API Endpoints

- `GET /api/health` — API and PostgreSQL connectivity health check
- `GET /api/public/services` — Published claim investigation services
- `GET /api/public/services/:slug` — Detailed view of a single investigation service
- `GET /api/public/case-studies` — Anonymized public case studies
- `GET /api/public/faqs` — Public agency FAQs
- `POST /api/inquiries` — Submit a confidential consultation / claim referral inquiry
