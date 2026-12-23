# Sahabad Solution

Standalone, **100% client-side** multi-route interactive case study and furniture installation service admin prototype for **Andika Ibnu Mubarok**'s portfolio (`sahabad-solution-portofolio`), built with **React, TypeScript, Ant Design v5, React Router v6, Redux Toolkit, Tailwind CSS, and Vite** for static deployment on **Vercel**.

- **Live Demo:** https://sahabad-solution-portofolio.vercel.app
- **Theme:** Warm Orange, Deep Navy Blue & White (Light & Dark mode)
- **Languages:** Bilingual **English (`EN`)** & **Bahasa Indonesia (`ID`)** via Redux Toolkit (`localStorage`: `andika_locale`, `andika_theme`)

> **Status:** `In Progress` (`statusConfirmed: true`)
> **Disclosure:** `public` | **Confidential:** `false`
>
> **Simulation Disclaimer:** *Interactive client-side simulation using mock data (Redux state, no database). Not production data.*
>
> **Flow Notice:** *Simplified concept flow — order transitions and dispatch recommendations use illustrative client-side state.*

## Multi-Route Interactive Experience

| Route | Screen | Highlights |
| --- | --- | --- |
| `/` | **Service Admin Overview** | Deep navy hero with confirmed `In Progress` / `Sedang Dikerjakan` badge, 3-step Recruiter Quick-Try bar, 4 live KPI `Statistic` cards (with qualified `~70%` admin web / `~30%` overall *reported by the developer*), interactive **Simplified concept flow** `Steps`, and Furniture Service Catalog (Grid/Table toggle, filters, active switch, detail drawer, quick-book CTA) |
| `/bookings` | **Service Orders & Booking Simulator** | Create mock furniture installation bookings (`Modal` + `Form`), filterable `Table` with category tags (`Installation`, `Repair`, `Maintenance`, `Delivery`), step-by-step **Simplified concept flow** transitions (`Request` → `Scheduled` → `Technician On-Site` → `Completed`), technician shift toggles, and dispatch `Drawer` powered by `rankTechniciansForBooking` |
| `/roadmap` | **Platform Roadmap & Scope** | Qualified progress breakdown (`~70%` admin web / `~30%` overall — *reported by the developer*), app filter cards, all **8 core features clearly marked `Planned` / `Direncanakan`**, and Three-Application Concept table |
| `/case-study` | **Architecture & Case Study** | Tabbed bilingual technical write-up preserving both hand-authored SVG diagrams, personas & permissions matrix, technical decision records, privacy/limitations/lessons, and contact links (`showGithub: false`, `contributionConfirmed: false`) |

## Mock Furniture Service Catalog

- **Installation (`Pemasangan`):** Wardrobe Assembly, Kitchen Set Installation, Office Desk Assembly
- **Repair (`Perbaikan`):** Cabinet Hinge & Slider Repair, Sofa Frame Repair
- **Maintenance (`Perawatan`):** Wood Dining Set Tightening & Care
- **Delivery (`Pengiriman`):** Flat-Pack Bedroom Set Delivery

## Progress Note (`reported`)

> *In progress. The admin web application is around 70% complete; the customer and technician mobile applications are still to be built, putting overall progress at roughly 30% (reported by the developer).*

All **8 core platform features** remain marked **`Planned`** / **`Direncanakan`** until individually confirmed.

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
| `npm run build` | Typecheck + Vite production build into `dist/` (with `vendor` chunk splitting) |
| `npm run preview` | Preview production bundle locally |
| `npm run check:content` | Scan `src/`, `src/data/`, and `dist/` for banned words, confidential names, `TODO_`, and sensitive patterns |
| `npm run check` | Full gate: `lint && typecheck && test && build && check:content` |

## Deploy on Vercel

Imported directly from [`Leryv/sahabad-solution-portofolio`](https://github.com/Leryv/sahabad-solution-portofolio) (`main` branch, separate from the existing 2025 `Leryv/sahabad-solution` website repo), Framework Preset: **Vite** (`npm run build` → `dist/`). `vercel.json` handles SPA rewrites for all sub-routes (`/bookings`, `/roadmap`, `/case-study`), security headers, and asset caching.

## AI Agent Configuration

- `.agents/rules/project-standards.md` — Always-on Antigravity workspace rules
- `.agents/skills/` & `.claude/skills/` — `content-sanitization-guard`, `sahabad-dispatch-simulator`, `vercel-static-qa`
- `.claude/commands/` — `/check` and `/sanitize`
