# Sahabad Solution — Design System

Visual specification for the Furniture Service Operations & Dispatch Studio. Built for clarity, dense scannability, and honest status communication without decorative gradients or visual clutter.

## 1. Layout Architecture

- **Navigation Rail (`220px`, desktop)**: Deep Navy fixed sidebar (`#0F2942` light, `#081526` dark) containing a minimal flat geometric joinery SVG mark, route navigation with open-order counter, and a concise development status summary footer. Active navigation rows use a subtle `rgba(255,255,255,0.08)` tint paired with a `2px` terracotta left indicator bar (`#EA580C`).
- **Top Surface Header (`48px`)**: Crisp flat surface bar (`#FFFFFF` light, `#0F1B2E` dark) separated by a `1px solid var(--border)` hairline — never a heavy colored bar. Houses the current route title, a quiet confirmed `In Progress` / `Sedang Dikerjakan` dot-badge, `EN | ID` segmented language switcher, theme toggle, and `Reset Mock Data` control.
- **Main Workspace Canvas**: Centered up to `1280px` on a light slate (`#F8FAFC`) or deep obsidian-navy (`#070E1A`) canvas. Related toolbars, filters, and data views fuse into single bordered frames rather than floating as disconnected stacked boxes.

## 2. Color Restraint

| Token | Light Mode | Dark Mode | Usage |
| --- | --- | --- | --- |
| `--navy` | `#0F2942` | `#081526` | Sidebar rail & diagram backbone only |
| `--bg` | `#F8FAFC` | `#070E1A` | Page canvas |
| `--surface` | `#FFFFFF` | `#0F1B2E` | Top header, workspace frames, drawers, modals |
| `--surface-muted` | `#F1F5F9` | `#182740` | Neutral pill fills, segmented tracks, hover surfaces |
| `--text` | `#0F172A` | `#F8FAFC` | Primary headings, labels, values |
| `--text-muted` | `#475569` | `#94A3B8` | Supporting descriptions, table column headers, disclaimers |
| `--border` | `#E2E8F0` | `#243858` | All `1px` structural hairlines & `divide-x` rules |
| `--accent` | `#EA580C` | `#FB923C` | Primary CTAs, `2px` active indicator bars, active stage highlights |
| `--accent-soft` | `#FFF7ED` | `#2A180D` | Subtle active row/stage tint |

Restraint rule: terracotta orange is reserved exclusively for primary actions, active bars, and in-progress indicators.

## 3. Typography

- **UI Sans**: `Plus Jakarta Sans Variable` (`@fontsource-variable/plus-jakarta-sans`), self-hosted.
- **Code / Data Mono**: `JetBrains Mono Variable` (`@fontsource-variable/jetbrains-mono`), self-hosted.
- **Headings**: Tightened tracking (`letter-spacing: -0.02em`), single `<h1>` per route (`24px–28px`, semibold/bold).
- **Tabular Figures**: Apply `.tabular-nums` (`font-variant-numeric: tabular-nums`) to KPI counts, reported percentages (`~70%`, `~30%`), order codes (`ORD-201`), service codes (`SRV-101`), estimated durations, capacities, and time slots.
- **Metadata & Table Headers**: `11px`, semibold, uppercase, `+0.04em` tracking in `--text-muted`.

## 4. Surfaces, Hairlines & Elevation

- **Flat geometry**: Global `borderRadius: 6` (with `4px` for compact pills/tags) and `boxShadow: 'none'` on cards and buttons.
- **Hairline framing**: Separate regions using `1px solid var(--border)` and CSS `divide-x` / `divide-y` rules inside single unified containers (e.g., 3-Step Quick-Try strip, 4-cell KPI & Progress bar, fused filter + table frames).
- **No hero gradient banners**: Route headers sit directly on the open canvas with clear typography and restrained action buttons.

## 5. Status Pills & Inline Disclaimers

- **Dot-status hairline pills** (`.studio-pill`): Crisp `1px` bordered chips with a `6px` status dot replace loud rainbow tags.
  - `Installation`: terracotta dot (`--dot-install`)
  - `Repair`: amber dot (`--dot-repair`)
  - `Maintenance`: slate dot (`--dot-maint`)
  - `Delivery`: steel-blue dot (`--dot-delivery`)
  - `Booked` / `Request`: muted neutral pill
  - `Assigned` / `Scheduled`: steel-blue dot
  - `In Progress` / `Technician On-Site`: warm accent-soft hairline + terracotta dot
  - `Completed`: forest green dot (`--dot-success`)
- **Static disclaimer strips** (`.studio-disclaimer`): Quiet `12px` muted copy with a `2px` left border (`border-left: 2px solid var(--border)`). Full `<Alert>` banners are reserved strictly for transient validation errors or action confirmations.
