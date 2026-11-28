# Architecture Overview

## Separation of Concerns

`frontend/` and `backend/` are completely decoupled packages with separate `package.json`, `tsconfig.json`, `node_modules`, and `.env` configurations:

1. **Frontend (`frontend/`)**:
   - Uses Next.js App Router (`src/app/`) with TypeScript (`strict: true`, `moduleResolution: "bundler"`).
   - Styled with Tailwind CSS v4 (`@tailwindcss/turbopack`).
   - Uses **GSAP** (`GsapHeroAccent`) and **Framer Motion** (`MotionReveal`) strictly inside `'use client'` components so Server Components remain lightweight and SEO-friendly.
   - Uses **Lucide React** for crisp iconography.
   - Communicates with the backend exclusively via HTTP REST calls (`src/lib/api.ts`) configured by `NEXT_PUBLIC_API_URL`.

2. **Backend (`backend/`)**:
   - Uses Express.js with TypeScript (`strict: true`, `module: "CommonJS"`, `rootDir: "src"`, `outDir: "dist"`).
   - Environment variables validated at startup with Zod (`src/config/env.ts`).
   - Security middleware (`helmet`, `cors` locked to `CORS_ORIGIN`, JSON body limit `1mb`).
   - Layered structure: `routes/` → `middleware/` → `controllers/` → `services/` → `config/prisma.ts`.

3. **Database (`backend/prisma/schema.prisma`)**:
   - PostgreSQL via Prisma ORM.
   - Contains only public website entities:
     - `InvestigationService`
     - `CaseStudy`
     - `Faq`
     - `Inquiry` (confidential public intake form submissions)
   - Intentionally excludes authentication, roles, tenants, billing, or internal case management tables.
