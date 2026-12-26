# GOKIVERSE

> **Build ideas, Make them work.**

GOKIVERSE transforms bold ideas into powerful digital experiences through technology, creativity and innovation.

This repository currently contains **Phase 01 — Project Setup & Technical Foundation** for the GOKIVERSE website. The architecture is prepared for future phases including brand identity, design system, motion choreography, cinematic 3D experiences, and full multi-page implementation.

---

## Technology Stack

### Installed (Phase 01 Foundation)

- **Framework:** [Next.js](https://nextjs.org/) `16.5.3` (App Router, Turbopack)
- **UI Library:** [React](https://react.dev/) `19.3.1` / `react-dom` `19.3.1`
- **Language:** [TypeScript](https://www.typescriptlang.org/) `^5` (`strict: true`)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) `4.3.3` (`@tailwindcss/turbopack`)
- **Linting:** [ESLint](https://eslint.org/) `^10` (`eslint-config-next` `16.5.3`)
- **Runtime / Package Manager:** Node.js & npm
- **Version Control:** Git

### Planned Future Integrations (Not Installed in Phase 01)

- **Animation:** GSAP + ScrollTrigger, Motion (Framer Motion), Lenis
- **3D & WebGL:** Three.js, React Three Fiber, Drei
- **Icons & Theming:** Lucide React, `next-themes`
- **Forms & Validation:** React Hook Form, Zod

---

## Getting Started

### Prerequisites

- Node.js 20+ (verified on `v22.20.0`)
- npm 10+ (verified on `11.12.1`)

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the Phase 01 placeholder page.

### Type Checking

```bash
npm run typecheck
```

### Linting

```bash
npm run lint
```

### Production Build & Start

```bash
npm run build
npm run start
```

---

## Environment Variables & Backend Setup

Copy `.env.example` to `.env.local` for local development (never commit `.env.local`):

```env
# Optional — canonical metadataBase & allowed Origin check
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Required for live contact form email delivery via Resend
# CONTACT_FROM_EMAIL must use a verified sender domain in Resend
RESEND_API_KEY=
CONTACT_FROM_EMAIL=
CONTACT_TO_EMAIL=

# Optional — Distributed rate limiting for serverless production (Upstash Redis)
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

### Local Development
1. Create `.env.local` from `.env.example` and populate your verified Resend credentials.
2. Restart `npm run dev` so Next.js loads the updated variables.
3. Without Resend credentials, `POST /api/contact` returns HTTP `503` (`EMAIL_NOT_CONFIGURED`) and never fakes success.

### Vercel Production Deployment
1. Open **Project Settings → Environment Variables** in Vercel.
2. Add `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (verified sender domain), and `CONTACT_TO_EMAIL`.
3. Add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for shared serverless rate limiting across instances.
4. Set `NEXT_PUBLIC_SITE_URL` to your production domain and enable **Vercel Web Analytics** in the Vercel dashboard (`<Analytics />` is already mounted in `src/app/layout.tsx`).
5. Never expose secret keys through `NEXT_PUBLIC_` variables or commit `.env*` files.

---

## Folder Architecture

```text
gokiverse/
├── public/
│   ├── images/          # Optimized static imagery
│   ├── videos/          # Video assets and motion backdrops
│   ├── models/          # 3D models (e.g., GLB/GLTF)
│   ├── textures/        # WebGL textures and environment maps
│   ├── icons/           # Brand icons and SVGs
│   └── fonts/           # Local self-hosted font files
│
├── src/
│   ├── app/
│   │   ├── layout.tsx   # Root Server Component layout & metadata defaults
│   │   ├── page.tsx     # Temporary Phase 01 homepage placeholder
│   │   ├── globals.css  # Minimal Tailwind CSS entry point
│   │   └── favicon.ico  # Application icon
│   │
│   ├── components/
│   │   ├── layout/      # Global layout components (navbar, footer, shell)
│   │   ├── sections/    # Page-specific content sections
│   │   ├── animations/  # Reusable motion & scroll-triggered components
│   │   ├── three/       # Three.js / React Three Fiber 3D scenes (dynamically loaded)
│   │   └── ui/          # Reusable primitives (buttons, cards, controls)
│   │
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Shared configuration & utility modules
│   │   └── site.ts      # Centralized GOKIVERSE site metadata configuration
│   ├── data/            # Structured content & static data modules
│   ├── types/           # Shared TypeScript interfaces & types
│   │   └── site.ts      # SiteConfig interface
│   └── styles/          # Additional stylesheets & future design tokens
│
├── .gitignore           # Excludes node_modules, .next, build output, and .env*
├── AGENTS.md            # Next.js 16 agent reference (managed by next dev)
├── eslint.config.mjs    # ESLint flat config (Next.js Core Web Vitals + TypeScript)
├── next.config.ts       # Next.js configuration (Turbopack, Tailwind, Cache Components)
├── package.json         # Project metadata, scripts, and dependencies
├── tsconfig.json        # Strict TypeScript config with @/* -> ./src/* alias
└── README.md            # Project documentation
```

---

## Performance & Architecture Notes

- The root layout (`src/app/layout.tsx`) remains a lightweight Server Component with zero heavy client-side libraries.
- Future 3D scenes under `src/components/three/` should be dynamically imported (`next/dynamic` or client boundaries) only where needed.
- Future animations under `src/components/animations/` should be scoped to leaf client components.
- Static media introduced in later phases should use `next/image` optimization where appropriate.

---

## Current Status

- **Phase 01 — Project Setup & Technical Foundation:** Complete (awaiting review and approval before Phase 02).
