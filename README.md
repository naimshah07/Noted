# Noted — Modern Note Taking SaaS

A beautifully designed, production-ready landing page & UI prototype for a cloud-first note-taking application built with Next.js 16, TypeScript, and Tailwind CSS v4.

## Overview

**Noted** helps users capture ideas, organize notes, and stay productive with a clean, modern interface. The project implements a complete marketing website including authentication screens, a dashboard preview, and a contact page — all built with type-safe React Server Components and the Next.js App Router.

Currently, Noted ships as a **frontend UI showcase** with realistic static pages and mock data. The architecture is intentionally structured so that a backend (Express/Supabase/Prisma/etc.) can be plugged in later without rewriting the UI layer.

**Target users:** Students, professionals, teams, and anyone who wants a clutter-free notes experience.

**Key design characteristics:**
- Warm, inviting brand palette (cream + orange)
- Custom Pogonia display typography
- Neobrutalist note-card accents with drop shadows
- Micro-interactions (scroll-aware nav, hover lifts, marquee)
- Fully responsive layouts from mobile → 4K

## Features

### Implemented in Codebase
- ✅ **Landing page** — Hero, Features, Testimonials, CTA, Contact, Footer sections
- ✅ **Sticky scroll-aware Navbar** — blurred backdrop on scroll, fixed positioning
- ✅ **Authentication UI** — Full Login and Signup page layouts (Google + GitHub OAuth buttons shown as UI only)
- ✅ **Dashboard mockup** — Greeting header, search bar, stats cards (Total / Pinned / Archived / Tags), recent notes grid, color-coded note cards
- ✅ **Contact page** — Dedicated route with info sidebar + detailed form (subject dropdown, full inputs)
- ✅ **Testimonials section** — Data-driven, typed testimonials rendered from a constants file
- ✅ **Trusted-by marquee** — Infinite horizontal scroll animation (pure CSS keyframes)
- ✅ **Custom local fonts** — Pogonia family (9 weights) self-hosted via `next/font/local` with CSS variables
- ✅ **Fully responsive** — Mobile → Desktop breakpoints (grid swaps, stacked forms, image visibility)
- ✅ **shadcn/ui ready** — Radix Nova style base, Button component with CVA variants, `cn()` utility
- ✅ **Accessibility** — Semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), aria-ready focus rings on base buttons, `required` attributes on form inputs
- ✅ **Type-safe** — Strict TypeScript, typed interfaces (Testimonial), path alias `@/*` → `src/*`

### Not Yet Connected / Roadmap Items (UI Only / Placeholder)
- Form submissions are not wired (no API routes yet)
- No real authentication (Login / Signup pages are visual only)
- Dashboard shows sample `sampleNotes` array — not fetched from DB

## Tech Stack

### Frontend
| Layer | Tools |
|---|---|
| Framework | **Next.js 16** (App Router, React Server Components, Turbopack enabled) |
| Rendering | **React 19** |
| Language | **TypeScript 5** (strict mode) |
| Styling | **Tailwind CSS v4** via `@tailwindcss/postcss` + `tw-animate-css` + CSS variables theme |
| UI Primitives | **Radix UI** via `radix-ui` meta-package, `@radix-ui/react-slot` |
| Components | **shadcn/ui** (Radix Nova preset, RSC + TSX enabled) |
| Icons | **Lucide React** v1 |
| Utilities | `clsx` + `tailwind-merge` (`cn()` helper), `class-variance-authority` for variant APIs |
| Fonts | Custom **Pogonia** type family (self-hosted, 9 weights via `next/font/local`) |

### Backend
> ⚠️ **No backend implemented yet.** Project is frontend-only. Designed to accept a future backend (Express, Next.js Route Handlers, tRPC, etc.) and database without UI rewrites.

### Database
> ⚠️ **No database implemented yet.** No Prisma schema, Drizzle schema, or Mongo config is present. `.env.example` includes placeholders (`DATABASE_URL`, `MONGODB_URI`, etc.) for when a DB is added.

### Authentication
> ⚠️ **Not implemented.** Login / Signup pages are static HTML forms. Buttons for "Google" and "GitHub" OAuth are present as visual placeholders only. `JWT_SECRET`, `GOOGLE_CLIENT_*`, etc. are reserved in `.env.example`.

### Infrastructure / Services
| Category | Present? | Notes |
|---|---|---|
| Package manager | **npm** | `package-lock.json` committed in root + client/ |
| Dev Server | **Turbopack** | Opt-in via `next.config.ts` |
| Linting | **ESLint 9** | `eslint-config-next` (TypeScript + Core Web Vitals) |
| Deploy targets | *Recommended:* **Vercel** (native Next.js hosting) |

## Project Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Browser Client                       │
│  (Next.js RSC + Client Components rendered to HTML/CSS) │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                  Next.js (Frontend only today)            │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────┐ │
│  │ App Router   │  │  Public      │  │  UI Layer      │ │
│  │ /  /login    │  │  assets/     │  │  components/   │ │
│  │ /signup      │  │  images/     │  │  sections/     │ │
│  │ /dashboard   │  │  fonts/      │  │  constants/    │ │
│  │ /contact     │  │              │  │  lib/utils.ts  │ │
│  └──────────────┘  └──────────────┘  └────────────────┘ │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼ (Future: add API / DB layer)
┌─────────────────────────────────────────────────────────┐
│           Future Backend (Planned / Not yet built)       │
│  Express or Next.js Route Handlers → Prisma/Drizzle      │
│  → MongoDB / PostgreSQL / Supabase → Auth (JWT/OAuth)   │
└─────────────────────────────────────────────────────────┘
```

**Responsibilities by folder:**
- `client/src/app/` — Route definitions, layouts, global CSS, metadata (Next.js App Router convention)
- `client/src/components/layout/` — Shared layout chrome (Navbar, future Sidebar, etc.)
- `client/src/components/sections/` — Large page sections (Hero, Features, CTA, etc.)
- `client/src/components/ui/` — Primitive shadcn-style UI components (Button, future Input/Card/etc.)
- `client/src/constants/` — Typed static data collections (testimonials)
- `client/src/types/` — Shared TypeScript interfaces
- `client/src/lib/` — Pure utilities (currently the `cn()` class merge helper)
- `client/public/` — Static assets shipped unchanged to CDN: fonts, images, favicon

## Folder Structure

```
note-app-project/
├── client/
│   ├── public/
│   │   ├── fonts/                 # Pogonia .ttf font files (self-hosted)
│   │   └── images/                # Hero, SVGs, testimonial avatars
│   ├── src/
│   │   ├── app/
│   │   │   ├── contact/page.tsx   # /contact  route
│   │   │   ├── dashboard/page.tsx # /dashboard route
│   │   │   ├── login/page.tsx     # /login route
│   │   │   ├── signup/page.tsx    # /signup route
│   │   │   ├── favicon.ico
│   │   │   ├── globals.css        # Tailwind v4 theme + brand tokens
│   │   │   ├── layout.tsx         # Root layout, font loading, metadata
│   │   │   └── page.tsx           # / (home) route
│   │   ├── components/
│   │   │   ├── layout/Navbar.tsx
│   │   │   ├── sections/          # Hero, Features, Testimonials, CTA, Contact, Footer, PlannerCards, FeatureCard, FeatureContent
│   │   │   └── ui/button.tsx      # shadcn/ui CVA Button primitive
│   │   ├── constants/testimonials.ts
│   │   ├── lib/utils.ts           # cn() class merger
│   │   └── types/testimonial.ts
│   ├── .gitignore
│   ├── components.json            # shadcn/ui (Radix Nova)
│   ├── eslint.config.mjs          # ESLint 9 flat config (Next TS + Vitals)
│   ├── next.config.ts             # Turbopack enabled
│   ├── package-lock.json
│   ├── package.json               # Next, React 19, Tailwind v4, shadcn/ui
│   ├── postcss.config.mjs         # @tailwindcss/postcss
│   └── tsconfig.json              # Strict TS, @/* path alias
├── Pogonia/                       # Full Pogonia family (OTF + TTF backups)
├── .env.example                   # Env template (safe, no real values)
├── .gitignore                     # Production ignore rules
├── package-lock.json
├── package.json                   # Root (currently tw-animate-css only)
└── README.md
```

## Installation

### Prerequisites
- Node.js **20+** (Next.js 16 requirement)
- npm **9+** (or pnpm / yarn — lockfile chosen is `package-lock.json`)

### Step 1 — Clone
```bash
git clone https://github.com/yourusername/note-app-project.git
cd note-app-project
```

### Step 2 — Install Dependencies
The frontend lives in `client/`. Run install there:
```bash
cd client
npm install
```

### Step 3 — Configure Environment Variables
Copy the template (project root) or create one inside `client/`. No env vars are strictly required to run the UI today — the template is provided for when you wire a backend.
```bash
cp ../.env.example .env.local
# Edit .env.local and add real values later when backend/DB is added
```

### Step 4 — Start Development Server
```bash
npm run dev
```

Open **http://localhost:3000** in your browser. Turbopack is enabled by default via `next.config.ts` for faster rebuilds.

### Available Scripts (from `client/`)
```bash
npm run dev      # Start Next.js dev server (Turbopack)
npm run build    # Production build → .next/
npm run start    # Serve built production app
npm run lint     # Run ESLint (TypeScript + Next.js Core Web Vitals rules)
```

## Pages & Routes

| Route | File | Purpose |
|---|---|---|
| `/` | `client/src/app/page.tsx` | Marketing landing page |
| `/login` | `client/src/app/login/page.tsx` | Login form (UI only) |
| `/signup` | `client/src/app/signup/page.tsx` | Registration form (UI only) |
| `/dashboard` | `client/src/app/dashboard/page.tsx` | Notes dashboard prototype with mock data |
| `/contact` | `client/src/app/contact/page.tsx` | Contact form + info |
| `/#features` | Anchor in Features section | Feature cards + marquee |
| `/#contact` | Anchor in Home Contact section | Quick contact CTA |

## Configuration Files Reference

| File | Purpose |
|---|---|
| [next.config.ts](file:///c:/Users/DELL/Desktop/Note%20App%20project/client/next.config.ts) | Enables Turbopack |
| [tsconfig.json](file:///c:/Users/DELL/Desktop/Note%20App%20project/client/tsconfig.json) | Strict TS + `@/*` alias + Next plugin |
| [postcss.config.mjs](file:///c:/Users/DELL/Desktop/Note%20App%20project/client/postcss.config.mjs) | Tailwind v4 PostCSS plugin |
| [eslint.config.mjs](file:///c:/Users/DELL/Desktop/Note%20App%20project/client/eslint.config.mjs) | ESLint 9 flat config (eslint-config-next) |
| [components.json](file:///c:/Users/DELL/Desktop/Note%20App%20project/client/components.json) | shadcn/ui RSC Radix Nova preset |
| [globals.css](file:///c:/Users/DELL/Desktop/Note%20App%20project/client/src/app/globals.css) | Tailwind v4 theme tokens + marquee animation |
| [.env.example](file:///c:/Users/DELL/Desktop/Note%20App%20project/.env.example) | Env var template (safe copy) |

## Environment Variables

Currently **optional** (no backend yet). When you wire auth + DB, copy `.env.example` → `.env.local` inside `client/` and fill in the relevant ones:

```
# App
NEXT_PUBLIC_APP_URL=
NODE_ENV=

# Pick DB:
DATABASE_URL=
MONGODB_URI=

# Auth
JWT_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# Services (as needed)
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
CLOUDINARY_*=
AWS_*=
```

## Production Build

```bash
cd client
npm run build
npm run start
```

Output is generated in `client/.next/` (ignored by git, per `.gitignore`).

### Recommended Deployment → Vercel
1. Push the repo to GitHub.
2. Visit **vercel.com/new** and import the repo.
3. Root Directory → set to `client/` (or keep root if you later add workspace support).
4. Add environment variables in Vercel project settings **only when backend is wired**.
5. Deploy.

## Project Status

**Current phase:** UI Prototype / Marketing Site v1

- ✅ Frontend design & components: Complete
- ✅ All page routes: Complete
- 🔲 Backend / API routes: Not started
- 🔲 Real auth (JWT / OAuth): Not started
- 🔲 Database persistence (CRUD notes): Not started
- 🔲 Form submission handlers (contact / auth): Not started
- 🔲 Dashboard real data (search / filter / edit): Not started

## Design System Highlights

- **Brand palette:** Cream background `#FFF8F2`, deep brown text `#4A2B1F`, orange accent `#F97316` (`orange-500`), neutral borders `#D9CFC5`.
- **Typography:** Pogonia (custom local font) mapped to `--font-sans`, `--font-mono`, `--font-heading` via Tailwind v4 theme tokens.
- **Components:** Cards use `rounded-3xl` with neobrutalist drop-shadow offsets (e.g., `shadow-[4px_4px_0px_#D9D9D9]`) on feature previews.
- **Motion:** Pure CSS marquee keyframes for "Trusted by" bar; scroll-aware Navbar blur; `hover:-translate-y-1` on note cards.
- **Dark mode tokens:** Already defined in `globals.css` via the `@custom-variant dark` mechanism (opt-in class-based switch).

## Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/my-feature`.
3. Make changes and run `npm run lint` (inside `client/`) to validate.
4. Open a PR with a clear description of what changed and why.

## License

© 2026 Noted. All rights reserved. (Replace with your chosen OSS license before public launch — e.g. MIT, Apache-2.0.)
