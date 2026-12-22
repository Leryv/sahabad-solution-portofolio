import { describe, expect, it } from 'vitest';
import { createAppStore } from '../src/store';
import {
  advanceBookingStatus,
  assignTechnician,
  createMockBooking,
  resetMockData,
  toggleTechnicianShift,
} from '../src/store/sahabadSlice';

describe('sahabadSlice', () => {
  it('assigns a technician, blocks skipping without technician, and advances to Completed', () => {
    const store = createAppStore();

    // Cannot advance Booked order without technician.
    store.dispatch(advanceBookingStatus('SB-201'));
    expect(store.getState().sahabad.validationError).toContain('Assign a technician');
    expect(store.getState().sahabad.bookings.find((b) => b.id === 'SB-201')?.status).toBe('Booked');

    // Assign TECH-01 (same zone, Installation specialty, no 09:00-11:00 conflict).
    store.dispatch(assignTechnician({ bookingId: 'SB-201', technicianId: 'TECH-01' }));
    expect(store.getState().sahabad.bookings.find((b) => b.id === 'SB-201')?.status).toBe('Assigned');
    expect(
      store.getState().sahabad.technicians.find((t) => t.id === 'TECH-01')?.activeJobsCount,
    ).toBe(2);

    // Advance Assigned -> In Progress -> Completed (releases slot & decrements activeJobsCount).
    store.dispatch(advanceBookingStatus('SB-201'));
    expect(store.getState().sahabad.bookings.find((b) => b.id === 'SB-201')?.status).toBe('In Progress');

    store.dispatch(advanceBookingStatus('SB-201'));
    expect(store.getState().sahabad.bookings.find((b) => b.id === 'SB-201')?.status).toBe('Completed');
    expect(
      store.getState().sahabad.technicians.find((t) => t.id === 'TECH-01')?.activeJobsCount,
    ).toBe(1);
  });

  it('prevents setting a technician with active jobs to Off Shift and allows idle toggle', () => {
    const store = createAppStore();

    store.dispatch(toggleTechnicianShift('TECH-01'));
    expect(store.getState().sahabad.validationError).toContain('active job');

    store.dispatch(toggleTechnicianShift('TECH-02'));
    expect(store.getState().sahabad.technicians.find((t) => t.id === 'TECH-02')?.availability).toBe(
      'Off Shift',
    );
  });

  it('creates new mock bookings and resets cleanly', () => {
    const store = createAppStore();
    store.dispatch(
      createMockBooking({
        customerLabel: 'Household Z (mock)',
        serviceType: 'Maintenance',
        zone: 'Zone Central',
        scheduledSlot: '16:00–18:00',
        notes: 'Test note',
      }),
    );

    expect(store.getState().sahabad.bookings.length).toBe(7);

    store.dispatch(resetMockData());
    expect(store.getState().sahabad.bookings.length).toBe(6);
    expect(store.getState().sahabad.selectedBookingId).toBe('SB-201');
  });
});
