---
name: sahabad-dispatch-simulator
description: >-
  Use this skill when implementing or testing sahabadSlice.ts, mock service
  bookings, zone/distance technician recommendation, technician assignment,
  order status progression, or the 3-app SVG diagram in Project 04.
---

# Sahabad Dispatch Simulator Skill

## State Contract (`src/store/sahabadSlice.ts`)

- `bookings`: mock customer service bookings covering `installation`, `maintenance`, `repair`, and `delivery`.
- `technicians`: mock technicians with `zone`, `skills`, `availability`, and `activeJobsCount`.
- `selectedBookingId`: currently inspected booking.

## Behaviors & Invariants

1. Compute a recommended technician for the selected booking using simple zone/distance match and availability (deterministic pure selector).
2. `assignTechnician({ bookingId, technicianId })` transitions a `Booked` order to `Assigned` and increments the technician's active job count.
3. `advanceBookingStatus(bookingId)` moves linearly along the simplified concept flow: `Booked -> Assigned -> In Progress -> Completed` (cannot skip `Assigned` without a technician).
4. `resetMockData` restores deterministic seed bookings and technicians.
5. Cover assignment, status progression, and reset in `store.test.ts`.
