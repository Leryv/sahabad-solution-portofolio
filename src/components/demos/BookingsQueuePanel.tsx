import { ArrowRight } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store';
import { advanceBookingStatus, selectBooking } from '../../store/sahabadSlice';
import type { BookingStatus } from '../../types/domain';

function statusBadgeTone(status: BookingStatus): string {
  switch (status) {
    case 'Booked':
      return 'badge-neutral';
    case 'Assigned':
      return 'badge-in-progress';
    case 'In Progress':
      return 'badge-warning';
    case 'Completed':
      return 'badge-success';
  }
}

function nextActionLabel(status: BookingStatus): string | null {
  switch (status) {
    case 'Assigned':
      return 'Start Service';
    case 'In Progress':
      return 'Mark Completed';
    case 'Booked':
    case 'Completed':
      return null;
  }
}

export function BookingsQueuePanel() {
  const dispatch = useAppDispatch();
  const bookings = useAppSelector((s) => s.sahabad.bookings);
  const technicians = useAppSelector((s) => s.sahabad.technicians);
  const selectedBookingId = useAppSelector((s) => s.sahabad.selectedBookingId);
  const serviceFilter = useAppSelector((s) => s.sahabad.serviceFilter);
  const statusFilter = useAppSelector((s) => s.sahabad.statusFilter);

  const visibleBookings = bookings.filter((booking) => {
    const matchService = serviceFilter === 'ALL' || booking.serviceType === serviceFilter;
    const matchStatus = statusFilter === 'ALL' || booking.status === statusFilter;
    return matchService && matchStatus;
  });

  return (
    <section
      aria-labelledby="bookings-queue-heading"
      className="rounded-lg border border-border bg-surface p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="bookings-queue-heading" className="text-base font-semibold text-text">
          Service Bookings Queue
        </h3>
        <span className="font-mono text-xs text-text-muted" aria-live="polite">
          {visibleBookings.length} of {bookings.length} bookings
        </span>
      </div>

      <ul className="mt-4 space-y-3">
        {visibleBookings.length === 0 ? (
          <li className="rounded-md border border-border bg-surface-muted px-4 py-6 text-center text-sm text-text-muted">
            No bookings match the active filters.
          </li>
        ) : (
          visibleBookings.map((booking) => {
            const isSelected = booking.id === selectedBookingId;
            const assignedTech = booking.assignedTechnicianId
              ? technicians.find((t) => t.id === booking.assignedTechnicianId)
              : null;
            const nextLabel = nextActionLabel(booking.status);

            return (
              <li
                key={booking.id}
                className={`rounded-md border p-3.5 transition-colors ${
                  isSelected
                    ? 'border-accent bg-surface-muted/80'
                    : 'border-border bg-surface'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-xs font-semibold text-text">
                      {booking.bookingCode} · {booking.serviceType}
                    </p>
                    <p className="text-sm font-medium text-text">{booking.customerLabel}</p>
                    <p className="mt-0.5 text-xs text-text-muted">
                      {booking.zone} · <span className="font-mono">{booking.scheduledSlot}</span>
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusBadgeTone(booking.status)}`}
                  >
                    {booking.status}
                  </span>
                </div>

                <p className="mt-2 text-xs text-text-muted">
                  Technician:{' '}
                  <span className="font-medium text-text">
                    {assignedTech ? assignedTech.name : 'Unassigned'}
                  </span>
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => dispatch(selectBooking(booking.id))}
                    aria-pressed={isSelected}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                      isSelected
                        ? 'border-accent bg-accent text-accent-contrast'
                        : 'border-border bg-surface-muted text-text hover:border-accent'
                    }`}
                  >
                    {isSelected ? 'Selected' : 'Inspect / Assign'}
                  </button>

                  {nextLabel && (
                    <button
                      type="button"
                      onClick={() => dispatch(advanceBookingStatus(booking.id))}
                      className="inline-flex items-center gap-1 rounded-md border border-accent/50 bg-surface px-2.5 py-1 text-xs font-semibold text-accent hover:bg-accent hover:text-accent-contrast"
                    >
                      {nextLabel}
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </li>
            );
          })
        )}
      </ul>
    </section>
  );
}
