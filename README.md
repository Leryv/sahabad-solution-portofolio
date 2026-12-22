# Project 04 — Sahabad Solution

Case study specification and AI-ready scaffold for **Sahabad Solution** (`sahabad-solution`), designed for 100% client-side interactive deployment on **Vercel** with **Redux Toolkit** (no backend, no database).

> **Status:** `In Progress` (`statusConfirmed: true`)
> **Disclosure:** `public` | **Confidential:** `false`

## Summary

A home-service platform in progress with separate customer, technician, and admin applications covering booking, assignment, status tracking, and scheduling.

## Progress Note (`reported`)

> *In progress. The admin web application is around 70% complete; the customer and technician mobile applications are still to be built, putting overall progress at roughly 30% (reported by the developer).*

*(This developer-reported project progress figure is strictly separate from Project 01.)*

## Architecture Concept

Three applications sharing one proposed REST API & Database:

| App | Primary Users | Intended Responsibilities |
| --- | --- | --- |
| Customer App | Customers | Book services (installation, maintenance, repair, delivery), share location, track order status |
| Technician App | Technicians | Receive assigned jobs, update job status, manage schedule / multiple jobs |
| Admin Web App | Operations admin | Monitor technicians & orders, view locations, location-based recommendations, assign & schedule technicians |

## Feature Status Table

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

*(Updated to `Partial` / `Implemented` only once Andika confirms each specific feature.)*

## Planned Interactive Redux Demo (`sahabadSlice.ts`)

- Simulate the **Admin Web App** dispatch view: list mock service bookings (installation, maintenance, repair, delivery) and mock technicians with zones/availability.
- Show a zone/distance-based **recommended technician** for a selected booking.
- Allow the admin to **Assign Technician** and advance order status (`Booked → Assigned → In Progress → Completed`) labeled as *"Simplified concept flow"*.
- **Reset Mock Data** button restoring deterministic seed state.

## Required SVG Diagram

3-app architecture + simplified concept flow (`Booking → Admin Review → Technician Assigned → Service Performed → Completed`).

## AI Agent Configuration

- `.agents/rules/project-standards.md` — Always-on Antigravity workspace rules
- `.agents/skills/` & `.claude/skills/` — `content-sanitization-guard`, `sahabad-dispatch-simulator`
- `.claude/commands/` — `/check` and `/sanitize`
