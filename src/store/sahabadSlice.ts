import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { INITIAL_FURNITURE_SERVICES } from '../data/furnitureServices';
import { rankTechniciansForBooking } from '../lib/recommender';
import type {
  BookingStatus,
  CoordinatesKm,
  FurnitureServiceItem,
  ServiceBooking,
  ServiceType,
  ServiceZone,
  Technician,
} from '../types/domain';

export type ServiceFilter = 'ALL' | ServiceType;
export type StatusFilter = 'ALL' | BookingStatus;

export const ZONE_COORDS: Record<ServiceZone, CoordinatesKm> = {
  'Zone Central': { x: 5, y: 5 },
  'Zone North': { x: 5, y: 12 },
  'Zone East': { x: 12, y: 5 },
  'Zone South': { x: 5, y: 1 },
  'Zone West': { x: 1, y: 5 },
};

export interface SahabadState {
  bookings: ServiceBooking[];
  technicians: Technician[];
  services: FurnitureServiceItem[];
  selectedBookingId: string | null;
  serviceFilter: ServiceFilter;
  statusFilter: StatusFilter;
  validationError: string | null;
  actionNotice: string | null;
  nextBookingSeq: number;
}

const INITIAL_BOOKINGS: ServiceBooking[] = [
  {
    id: 'SB-201',
    bookingCode: 'ORD-201',
    customerLabel: 'Household A (mock)',
    serviceType: 'Installation',
    serviceId: 'srv-wardrobe',
    serviceTitle: 'Wardrobe Assembly',
    roomLabel: 'Master Bedroom',
    quantity: 1,
    preferredDate: '2026-12-26',
    zone: 'Zone North',
    coordsKm: { x: 5.5, y: 11.4 },
    scheduledSlot: '09:00–11:00',
    status: 'Booked',
    assignedTechnicianId: null,
    notes: '3-door sliding wardrobe with wall anchoring requested.',
  },
  {
    id: 'SB-202',
    bookingCode: 'ORD-202',
    customerLabel: 'Household B (mock)',
    serviceType: 'Repair',
    serviceId: 'srv-hinge',
    serviceTitle: 'Cabinet Hinge & Slider Repair',
    roomLabel: 'Pantry / Kitchen',
    quantity: 4,
    preferredDate: '2026-12-26',
    zone: 'Zone Central',
    coordsKm: { x: 5.2, y: 5.4 },
    scheduledSlot: '10:00–12:00',
    status: 'Booked',
    assignedTechnicianId: null,
    notes: 'Two upper hinges sagging and one drawer slider sticking.',
  },
  {
    id: 'SB-203',
    bookingCode: 'ORD-203',
    customerLabel: 'Household C (mock)',
    serviceType: 'Maintenance',
    serviceId: 'srv-dining',
    serviceTitle: 'Wood Dining Set Tightening & Care',
    roomLabel: 'Dining Room',
    quantity: 1,
    preferredDate: '2026-12-27',
    zone: 'Zone East',
    coordsKm: { x: 11.6, y: 5.3 },
    scheduledSlot: '13:00–15:00',
    status: 'Booked',
    assignedTechnicianId: null,
    notes: '6-seat wood dining set bolt check and felt pad replacement.',
  },
  {
    id: 'SB-204',
    bookingCode: 'ORD-204',
    customerLabel: 'Household D (mock)',
    serviceType: 'Delivery',
    serviceId: 'srv-bedroom-delivery',
    serviceTitle: 'Flat-Pack Bedroom Set Delivery',
    roomLabel: 'Second Floor Bedroom',
    quantity: 3,
    preferredDate: '2026-12-27',
    zone: 'Zone West',
    coordsKm: { x: 1.5, y: 4.8 },
    scheduledSlot: '14:00–16:00',
    status: 'Booked',
    assignedTechnicianId: null,
    notes: 'Boxed bed frame and two nightstands; freight lift available.',
  },
  {
    id: 'SB-205',
    bookingCode: 'ORD-205',
    customerLabel: 'Household E (mock)',
    serviceType: 'Repair',
    serviceId: 'srv-sofa',
    serviceTitle: 'Sofa Frame Repair',
    roomLabel: 'Living Room',
    quantity: 1,
    preferredDate: '2026-12-26',
    zone: 'Zone South',
    coordsKm: { x: 4.8, y: 1.3 },
    scheduledSlot: '09:00–11:00',
    status: 'Assigned',
    assignedTechnicianId: 'TECH-03',
    notes: 'Loose rear leg bracket and creaking armrest joint.',
  },
  {
    id: 'SB-206',
    bookingCode: 'ORD-206',
    customerLabel: 'Household F (mock)',
    serviceType: 'Installation',
    serviceId: 'srv-kitchen',
    serviceTitle: 'Kitchen Set Installation',
    roomLabel: 'Kitchen Area',
    quantity: 1,
    preferredDate: '2026-12-26',
    zone: 'Zone North',
    coordsKm: { x: 6.1, y: 12.2 },
    scheduledSlot: '13:00–15:00',
    status: 'In Progress',
    assignedTechnicianId: 'TECH-01',
    notes: 'Upper cabinet mounting underway on site.',
  },
];

const INITIAL_TECHNICIANS: Technician[] = [
  {
    id: 'TECH-01',
    name: 'Tech Alpha (mock)',
    homeZone: 'Zone North',
    coordsKm: { x: 5.0, y: 11.8 },
    specialties: ['Installation', 'Maintenance'],
    availability: 'On Duty',
    activeJobsCount: 1,
    maxDailyJobs: 3,
    scheduledSlots: ['13:00–15:00'],
  },
  {
    id: 'TECH-02',
    name: 'Tech Beta (mock)',
    homeZone: 'Zone Central',
    coordsKm: { x: 5.1, y: 5.0 },
    specialties: ['Repair', 'Maintenance'],
    availability: 'Available',
    activeJobsCount: 0,
    maxDailyJobs: 3,
    scheduledSlots: [],
  },
  {
    id: 'TECH-03',
    name: 'Tech Gamma (mock)',
    homeZone: 'Zone South',
    coordsKm: { x: 5.0, y: 1.2 },
    specialties: ['Repair', 'Delivery'],
    availability: 'On Duty',
    activeJobsCount: 1,
    maxDailyJobs: 3,
    scheduledSlots: ['09:00–11:00'],
  },
  {
    id: 'TECH-04',
    name: 'Tech Delta (mock)',
    homeZone: 'Zone East',
    coordsKm: { x: 11.9, y: 5.0 },
    specialties: ['Maintenance', 'Installation', 'Delivery'],
    availability: 'Available',
    activeJobsCount: 0,
    maxDailyJobs: 3,
    scheduledSlots: [],
  },
  {
    id: 'TECH-05',
    name: 'Tech Epsilon (mock)',
    homeZone: 'Zone West',
    coordsKm: { x: 1.2, y: 5.1 },
    specialties: ['Delivery', 'Repair'],
    availability: 'Available',
    activeJobsCount: 0,
    maxDailyJobs: 2,
    scheduledSlots: [],
  },
];

export function createInitialSahabadState(): SahabadState {
  return {
    bookings: INITIAL_BOOKINGS.map((b) => ({
      ...b,
      coordsKm: { ...b.coordsKm },
    })),
    technicians: INITIAL_TECHNICIANS.map((t) => ({
      ...t,
      coordsKm: { ...t.coordsKm },
      specialties: [...t.specialties],
      scheduledSlots: [...t.scheduledSlots],
    })),
    services: INITIAL_FURNITURE_SERVICES.map((s) => ({
      ...s,
      name: { ...s.name },
      shortDesc: { ...s.shortDesc },
      details: { ...s.details },
      toolsIncluded: {
        en: [...s.toolsIncluded.en],
        id: [...s.toolsIncluded.id],
      },
    })),
    selectedBookingId: 'SB-201',
    serviceFilter: 'ALL',
    statusFilter: 'ALL',
    validationError: null,
    actionNotice: null,
    nextBookingSeq: 207,
  };
}

export interface CreateBookingPayload {
  customerLabel: string;
  serviceType: ServiceType;
  serviceId?: string;
  serviceTitle?: string;
  roomLabel?: string;
  quantity?: number;
  preferredDate?: string;
  zone: ServiceZone;
  scheduledSlot: string;
  notes: string;
}

const sahabadSlice = createSlice({
  name: 'sahabad',
  initialState: createInitialSahabadState,
  reducers: {
    selectBooking(state, action: PayloadAction<string | null>) {
      state.selectedBookingId = action.payload;
      state.validationError = null;
    },
    setServiceFilter(state, action: PayloadAction<ServiceFilter>) {
      state.serviceFilter = action.payload;
    },
    setStatusFilter(state, action: PayloadAction<StatusFilter>) {
      state.statusFilter = action.payload;
    },
    clearValidationError(state) {
      state.validationError = null;
    },
    toggleServiceActive(state, action: PayloadAction<string>) {
      const service = state.services.find((s) => s.id === action.payload);
      if (!service) {
        return;
      }
      service.active = !service.active;
      state.validationError = null;
      state.actionNotice = `${service.name.en} is now ${service.active ? 'Active' : 'Paused'}.`;
    },
    assignTechnician(
      state,
      action: PayloadAction<{ bookingId: string; technicianId: string }>,
    ) {
      const { bookingId, technicianId } = action.payload;
      const booking = state.bookings.find((b) => b.id === bookingId);
      if (!booking) {
        state.validationError = `Booking ${bookingId} was not found.`;
        return;
      }
      if (booking.status === 'Completed' || booking.status === 'In Progress') {
        state.validationError = `Cannot reassign ${booking.bookingCode} while status is ${booking.status}.`;
        return;
      }

      const tech = state.technicians.find((t) => t.id === technicianId);
      if (!tech) {
        state.validationError = `Technician ${technicianId} was not found.`;
        return;
      }

      if (booking.assignedTechnicianId === tech.id) {
        state.actionNotice = `${tech.name} is already assigned to ${booking.bookingCode}.`;
        state.validationError = null;
        return;
      }

      const ranked = rankTechniciansForBooking(booking, state.technicians);
      const evaluation = ranked.find((item) => item.technician.id === tech.id);
      if (!evaluation || !evaluation.eligible) {
        state.validationError = evaluation
          ? `${tech.name} cannot be assigned: ${evaluation.summaryReason}`
          : `${tech.name} is not eligible for this booking.`;
        return;
      }

      if (booking.assignedTechnicianId) {
        const previousTech = state.technicians.find(
          (t) => t.id === booking.assignedTechnicianId,
        );
        if (previousTech) {
          previousTech.activeJobsCount = Math.max(0, previousTech.activeJobsCount - 1);
          previousTech.scheduledSlots = previousTech.scheduledSlots.filter(
            (slot) => slot !== booking.scheduledSlot,
          );
          if (previousTech.activeJobsCount === 0 && previousTech.availability === 'On Duty') {
            previousTech.availability = 'Available';
          }
        }
      }

      booking.assignedTechnicianId = tech.id;
      booking.status = 'Assigned';
      tech.activeJobsCount += 1;
      if (!tech.scheduledSlots.includes(booking.scheduledSlot)) {
        tech.scheduledSlots.push(booking.scheduledSlot);
      }
      tech.availability = 'On Duty';
      state.validationError = null;
      state.actionNotice = `Assigned ${tech.name} to ${booking.bookingCode} (${booking.serviceType}).`;
    },
    advanceBookingStatus(state, action: PayloadAction<string>) {
      const booking = state.bookings.find((b) => b.id === action.payload);
      if (!booking) {
        state.validationError = `Booking ${action.payload} was not found.`;
        return;
      }

      if (booking.status === 'Booked') {
        state.validationError = `Assign a technician to ${booking.bookingCode} before starting service.`;
        return;
      }
      if (booking.status === 'Assigned') {
        booking.status = 'In Progress';
        state.validationError = null;
        state.actionNotice = `${booking.bookingCode} moved to In Progress.`;
        return;
      }
      if (booking.status === 'In Progress') {
        booking.status = 'Completed';
        if (booking.assignedTechnicianId) {
          const tech = state.technicians.find((t) => t.id === booking.assignedTechnicianId);
          if (tech) {
            tech.activeJobsCount = Math.max(0, tech.activeJobsCount - 1);
            tech.scheduledSlots = tech.scheduledSlots.filter(
              (slot) => slot !== booking.scheduledSlot,
            );
            if (tech.activeJobsCount === 0 && tech.availability === 'On Duty') {
              tech.availability = 'Available';
            }
          }
        }
        state.validationError = null;
        state.actionNotice = `${booking.bookingCode} marked Completed and technician slot released.`;
        return;
      }
      state.actionNotice = `${booking.bookingCode} is already Completed.`;
    },
    createMockBooking(state, action: PayloadAction<CreateBookingPayload>) {
      const customer = action.payload.customerLabel.trim();
      const slot = action.payload.scheduledSlot.trim();
      if (!customer) {
        state.validationError = 'Customer label is required to create a booking.';
        return;
      }
      if (!slot) {
        state.validationError = 'Scheduled slot is required to create a booking.';
        return;
      }

      const seq = state.nextBookingSeq;
      state.nextBookingSeq += 1;
      const baseCoords = ZONE_COORDS[action.payload.zone];
      const matchedCatalog = action.payload.serviceId
        ? state.services.find((s) => s.id === action.payload.serviceId)
        : undefined;

      const newBooking: ServiceBooking = {
        id: `SB-${seq}`,
        bookingCode: `ORD-${seq}`,
        customerLabel: customer,
        serviceType: action.payload.serviceType,
        serviceId: action.payload.serviceId ?? matchedCatalog?.id,
        serviceTitle:
          action.payload.serviceTitle?.trim() ||
          matchedCatalog?.name.en ||
          `${action.payload.serviceType} Service`,
        roomLabel: action.payload.roomLabel?.trim() || 'General Room',
        quantity:
          typeof action.payload.quantity === 'number' && action.payload.quantity > 0
            ? action.payload.quantity
            : 1,
        preferredDate: action.payload.preferredDate?.trim() || '2026-12-28',
        zone: action.payload.zone,
        coordsKm: {
          x: Math.round((baseCoords.x + 0.3) * 10) / 10,
          y: Math.round((baseCoords.y - 0.2) * 10) / 10,
        },
        scheduledSlot: slot,
        status: 'Booked',
        assignedTechnicianId: null,
        notes: action.payload.notes.trim() || 'Created in client-side simulation.',
      };

      state.bookings.unshift(newBooking);
      state.selectedBookingId = newBooking.id;
      state.validationError = null;
      state.actionNotice = `Created mock booking ${newBooking.bookingCode}.`;
    },
    toggleTechnicianShift(state, action: PayloadAction<string>) {
      const tech = state.technicians.find((t) => t.id === action.payload);
      if (!tech) {
        return;
      }
      if (tech.availability === 'Off Shift') {
        tech.availability = tech.activeJobsCount > 0 ? 'On Duty' : 'Available';
        state.validationError = null;
        state.actionNotice = `${tech.name} is back on shift.`;
        return;
      }
      if (tech.activeJobsCount > 0) {
        state.validationError = `Cannot set ${tech.name} to Off Shift while holding ${tech.activeJobsCount} active job(s).`;
        return;
      }
      tech.availability = 'Off Shift';
      state.validationError = null;
      state.actionNotice = `${tech.name} set to Off Shift.`;
    },
    resetMockData() {
      return createInitialSahabadState();
    },
  },
});

export const {
  selectBooking,
  setServiceFilter,
  setStatusFilter,
  clearValidationError,
  toggleServiceActive,
  assignTechnician,
  advanceBookingStatus,
  createMockBooking,
  toggleTechnicianShift,
  resetMockData,
} = sahabadSlice.actions;

export const sahabadReducer = sahabadSlice.reducer;
