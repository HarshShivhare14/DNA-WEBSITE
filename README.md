# Claim Investigation Agency Website

Public-facing corporate website and REST API architecture for an independent Claim Investigation Agency.

> **Scope & Domain Boundary:** Strictly a **public-facing agency website** (services, methodology, company profile, compliance standards, and confidential business enquiry intake) — **not** a SaaS product, admin panel, CRM, client portal, or case management software.

## Tech Stack

- **Frontend (`frontend/`)**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, self-hosted Manrope & Inter (`@fontsource`), GSAP + ScrollTrigger, Framer Motion, Lucide React, React Hook Form + Zod
- **Backend (`backend/`)**: Node.js, Express.js, TypeScript, Zod, Helmet, CORS, `express-rate-limit`, Nodemailer
- **Database (`backend/prisma/`)**: PostgreSQL + Prisma ORM

## Public Website Routes (`frontend/`)

- `/` — Homepage (Hero, About, Main Services, Medical/Hospital/Motor/Death Highlights, 9-Step Timeline, Why Choose Us, Industries, FAQ, CTA)
- `/about` — About Us & Company Profile
- `/services` — Practice Areas Overview (filterable across 9 disciplines)
- `/services/[slug]` — Dedicated pages for all 9 investigation services:
  - `medical-claim-investigation`
  - `hospital-verification`
  - `motor-claim-investigation`
  - `accident-investigation`
  - `death-claim-investigation`
  - `field-investigation`
  - `address-verification`
  - `employment-verification`
  - `document-verification`
- `/process` — 9-Step Animated Investigation Process
- `/industries` — Authorised Sectors Supported
- `/why-choose-us` — Agency Commitments & Verification Standards
- `/contact` — Confidential Business Enquiry Form & Intake FAQ
- `/sitemap.xml` & `/robots.txt` — Dynamic SEO metadata endpoints

## REST API Endpoints (`backend/`)

See [backend/docs/API.md](backend/docs/API.md) for full request/response contracts:

- `POST /api/v1/enquiries` — Validates, sanitizes, stores enquiries in PostgreSQL, generates a unique `ENQ-YYYYMMDD-XXXXXX` reference number, and dispatches agency email notification
- `GET /api/v1/health` — API and PostgreSQL connectivity health check
- `GET /api/v1/public/services` & `/services/:slug` — Published services
- `GET /api/v1/public/faqs` — Published FAQs

## Local Setup & Independent Execution

### Backend (`backend/`)

```bash
cd backend
npm install
cp .env.example .env       # Update DATABASE_URL, CORS_ORIGIN, and optional SMTP credentials
npm run db:generate
npm run db:migrate
npm run db:seed            # Optional public content seed
npm test                   # Runs unit + HTTP API integration suite
npm run dev                # http://localhost:5000
```

### Frontend (`frontend/`)

```bash
cd frontend
npm install
cp .env.example .env.local # Set NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
npm run typecheck
npm run lint
npm run build
npm run dev                # http://localhost:3000
```

### Root Convenience Scripts

```bash
npm install
npm run dev                # Runs frontend (3000) and backend (5000) concurrently
npm run typecheck          # Typechecks both apps separately
npm run build              # Builds both apps separately
```
