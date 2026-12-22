# Sahabad Solution

Standalone, **100% client-side** interactive case study and Redux Toolkit Admin Web App dispatch simulator for **Andika Ibnu Mubarok**'s portfolio (`sahabad-solution-portofolio`), configured for static deployment on **Vercel**.

> **Status:** `In Progress` (`statusConfirmed: true`)
> **Disclosure:** `public` | **Confidential:** `false`
>
> **Simulation Disclaimer:** *Interactive client-side simulation using mock data (Redux state, no database). Not production data.*
>
> **Flow Notice:** *Simplified concept flow — order transitions and dispatch recommendations use illustrative client-side state.*

## Case Study Overview

A home-service platform in progress with separate customer, technician, and admin applications covering booking, assignment, status tracking, and scheduling.

### Progress Note (`reported`)

> *In progress. The admin web application is around 70% complete; the customer and technician mobile applications are still to be built, putting overall progress at roughly 30% (reported by the developer).*

*(This developer-reported project progress note is strictly distinct from other enterprise case studies.)*

### Architecture Concept (3 Apps + Proposed Shared API)

| App | Primary Users | Intended Responsibilities |
| --- | --- | --- |
| Customer App | Customers | Book services (installation, maintenance, repair, delivery), share location, track order status |
| Technician App | Technicians | Receive assigned jobs, update job status, manage schedule / multiple jobs |
| Admin Web App | Operations admin | Monitor technicians & orders, view locations, location-based recommendations, assign & schedule technicians |

### Feature Status Table

All 8 core features are displayed as **`Planned`** until Andika confirms individual features as `Partial` or `Implemented`:

| Feature | App | Status |
| --- | --- | --- |
| Service booking | Customer | `Planned` |
| Service types (installation, maintenance, repair, delivery) | Customer | `Planned` |
| Technician assignment | Admin | `Planned` |
| Technician & order status monitoring | Admin | `Planned` |
| Customer/order location information | Customer/Admin | `Planned` |
| Location-based technician recommendation | Admin | `Planned` |
| Admin assignment decision | Admin | `Planned` |
| Technician scheduling / multiple jobs | Technician/Admin | `Planned` |

## Interactive Redux Toolkit Admin Dispatch Simulator (`src/store/sahabadSlice.ts`)

- **Bookings Queue** — Mock service bookings across `Installation`, `Maintenance`, `Repair`, and `Delivery`, filterable by service type and status (`Booked`, `Assigned`, `In Progress`, `Completed`).
- **New Mock Booking Form** — Add new mock service orders directly into Redux state.
- **Distance/Zone-Based Technician Recommender** (`src/lib/recommender.ts`) — Pure deterministic ranking scoring eligibility (shift, daily job cap, time-slot conflicts), specialty match, zone match, distance (`km`), and current workload; highlights the top eligible match as **`Recommended`**.
- **Dispatch & Linear Status Transitions** — Assign or reassign technicians (`Booked → Assigned`) and advance orders along the simplified concept flow (`Assigned → In Progress → Completed`), automatically updating active job counts and releasing slots upon completion.
- **Reset Mock Data** — Restores exact deterministic initial seed state and clears persisted `localStorage`.

## Project Structure

```text
sahabad-solution-portofolio/
├─ .agents/                  # Antigravity rules & AI skills
├─ .claude/                  # Claude Code memory, skills & slash commands
├─ AGENTS.md / CLAUDE.md     # Agent instructions
├─ scripts/check-content.ts  # Banned-word, TODO_ & sensitive-pattern scanner
├─ src/
│  ├─ components/
│  │  ├─ case-study/         # StatusBadge, ProgressNoteCard, FeatureStatusTable, AtAGlance, TableOfContents, DecisionRecordCard
│  │  ├─ demos/              # SahabadAdminDemo, SahabadToolbar, BookingsQueuePanel, TechnicianDispatchPanel
│  │  ├─ diagrams/           # DiagramFigure, ThreeAppArchitectureDiagram, SimplifiedBookingFlowDiagram
│  │  └─ layout/             # SkipLink, SiteHeader, ThemeToggle, SiteFooter, ContactLinks
│  ├─ data/                  # profile.ts, project04.ts
│  ├─ lib/                   # recommender.ts (pure distance/zone ranking), visibility.ts
│  ├─ store/                 # index.ts (store + localStorage sync), sahabadSlice.ts
│  ├─ styles/globals.css     # Stone + blue design tokens, light/dark, focus, reduced-motion
│  └─ types/domain.ts        # Strict TypeScript domain models
├─ tests/                    # recommender.test.ts, store.test.ts, content.test.ts, demo.test.tsx
└─ vercel.json               # Security headers, asset caching & SPA fallback rewrite
```

## Local Development & Quality Checks

```bash
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run lint` | Run ESLint (TypeScript + React Hooks + `jsx-a11y`) |
| `npm run typecheck` | Run `tsc --noEmit` (`strict: true`, `noUncheckedIndexedAccess: true`) |
| `npm run test` | Run Vitest unit & component tests |
| `npm run build` | Typecheck + Vite production build into `dist/` |
| `npm run preview` | Preview production bundle locally |
| `npm run check:content` | Scan `src/data/` and `dist/` for banned words, `TODO_`, and sensitive patterns |
| `npm run check` | Full gate: `lint && typecheck && test && build && check:content` |

## Deploy on Vercel

1. Push this standalone repository's `main` branch to the GitHub repository [`Leryv/sahabad-solution-portofolio`](https://github.com/Leryv/sahabad-solution-portofolio) (separate from the existing 2025 `Leryv/sahabad-solution` website repo).
2. In Vercel, import `Leryv/sahabad-solution-portofolio`.
3. Preset: **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
4. Deploy — `vercel.json` is already configured.

## AI Agent Configuration

- `.agents/rules/project-standards.md` — Always-on Antigravity workspace rules
- `.agents/skills/` & `.claude/skills/` — `content-sanitization-guard`, `sahabad-dispatch-simulator`, `vercel-static-qa`
- `.claude/commands/` — `/check` and `/sanitize`
