import { describe, expect, it } from 'vitest';
import { computeDistanceKm, rankTechniciansForBooking } from '../src/lib/recommender';
import type { ServiceBooking, Technician } from '../src/types/domain';

const booking: ServiceBooking = {
  id: 'B1',
  bookingCode: 'ORD-1',
  customerLabel: 'Test Customer',
  serviceType: 'Repair',
  zone: 'Zone Central',
  coordsKm: { x: 5, y: 5 },
  scheduledSlot: '09:00–11:00',
  status: 'Booked',
  assignedTechnicianId: null,
  notes: '',
};

const techs: Technician[] = [
  {
    id: 'T1',
    name: 'Off Shift Specialist',
    homeZone: 'Zone Central',
    coordsKm: { x: 5, y: 5 },
    specialties: ['Repair'],
    availability: 'Off Shift',
    activeJobsCount: 0,
    maxDailyJobs: 3,
    scheduledSlots: [],
  },
  {
    id: 'T2',
    name: 'Slot Conflict Specialist',
    homeZone: 'Zone Central',
    coordsKm: { x: 5.1, y: 5 },
    specialties: ['Repair'],
    availability: 'On Duty',
    activeJobsCount: 1,
    maxDailyJobs: 3,
    scheduledSlots: ['09:00–11:00'],
  },
  {
    id: 'T3',
    name: 'Far Cross-Zone Specialist',
    homeZone: 'Zone East',
    coordsKm: { x: 12, y: 5 },
    specialties: ['Repair'],
    availability: 'Available',
    activeJobsCount: 0,
    maxDailyJobs: 3,
    scheduledSlots: [],
  },
  {
    id: 'T4',
    name: 'Nearby Zone Specialist',
    homeZone: 'Zone Central',
    coordsKm: { x: 6, y: 5 },
    specialties: ['Repair', 'Maintenance'],
    availability: 'Available',
    activeJobsCount: 0,
    maxDailyJobs: 3,
    scheduledSlots: [],
  },
];

describe('technician recommender', () => {
  it('computes rounded Euclidean distance in km', () => {
    expect(computeDistanceKm({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5);
    expect(computeDistanceKm({ x: 5, y: 5 }, { x: 5.5, y: 6.2 })).toBe(1.3);
  });

  it('recommends eligible same-zone specialty technician and flags ineligible ones', () => {
    const ranked = rankTechniciansForBooking(booking, techs);
    expect(ranked[0]?.technician.id).toBe('T4');
    expect(ranked[0]?.isRecommended).toBe(true);
    expect(ranked[0]?.eligible).toBe(true);

    const conflict = ranked.find((r) => r.technician.id === 'T2');
    expect(conflict?.eligible).toBe(false);
    expect(conflict?.hasSlotConflict).toBe(true);

    const offShift = ranked.find((r) => r.technician.id === 'T1');
    expect(offShift?.eligible).toBe(false);
  });
});
