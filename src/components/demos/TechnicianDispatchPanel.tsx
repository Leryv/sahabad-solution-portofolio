import { MapPin, UserCheck } from 'lucide-react';
import { useMemo } from 'react';
import { rankTechniciansForBooking } from '../../lib/recommender';
import { useAppDispatch, useAppSelector } from '../../store';
import { assignTechnician, toggleTechnicianShift } from '../../store/sahabadSlice';

export function TechnicianDispatchPanel() {
  const dispatch = useAppDispatch();
  const bookings = useAppSelector((s) => s.sahabad.bookings);
  const technicians = useAppSelector((s) => s.sahabad.technicians);
  const selectedBookingId = useAppSelector((s) => s.sahabad.selectedBookingId);

  const selectedBooking =
    bookings.find((b) => b.id === selectedBookingId) ?? bookings[0] ?? null;

  const ranked = useMemo(
    () =>
      selectedBooking
        ? rankTechniciansForBooking(selectedBooking, technicians)
        : [],
    [selectedBooking, technicians],
  );

  if (!selectedBooking) {
    return null;
  }

  const canAssign =
    selectedBooking.status === 'Booked' || selectedBooking.status === 'Assigned';

  return (
    <section
      aria-labelledby="dispatch-panel-heading"
      className="rounded-lg border border-border bg-surface p-5"
    >
      <div className="border-b border-border pb-3">
        <h3 id="dispatch-panel-heading" className="text-base font-semibold text-text">
          Technician Recommendation — <span className="font-mono">{selectedBooking.bookingCode}</span>
        </h3>
        <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-text-muted">
          <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          {selectedBooking.serviceType} · {selectedBooking.zone} ·{' '}
          <span className="font-mono">{selectedBooking.scheduledSlot}</span>
        </p>
      </div>

      <ul className="mt-4 space-y-3">
        {ranked.map((item) => {
          const isAssignedHere =
            selectedBooking.assignedTechnicianId === item.technician.id;
          return (
            <li
              key={item.technician.id}
              className={`rounded-md border p-3.5 text-xs ${
                item.isRecommended
                  ? 'border-accent bg-surface-muted/80'
                  : 'border-border bg-surface'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-text">
                      {item.technician.name}
                    </span>
                    {item.isRecommended && (
                      <span className="rounded-full badge-in-progress px-2 py-0.5 text-[11px] font-semibold">
                        Recommended
                      </span>
                    )}
                    {isAssignedHere && (
                      <span className="inline-flex items-center gap-1 rounded-full badge-success px-2 py-0.5 text-[11px] font-semibold">
                        <UserCheck className="h-3 w-3" aria-hidden="true" />
                        Assigned
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-text-muted">
                    {item.technician.homeZone} · Specialties:{' '}
                    <span className="text-text">
                      {item.technician.specialties.join(', ')}
                    </span>
                  </p>
                  <p className="mt-0.5 text-text-muted">
                    Load:{' '}
                    <span className="font-mono text-text">
                      {item.technician.activeJobsCount}/{item.technician.maxDailyJobs}
                    </span>{' '}
                    · Shift:{' '}
                    <span className="font-medium text-text">
                      {item.technician.availability}
                    </span>
                  </p>
                  <p className="mt-1 font-medium text-text">{item.summaryReason}</p>
                </div>

                <div className="flex flex-col items-end gap-1.5">
                  <button
                    type="button"
                    disabled={!canAssign || !item.eligible || isAssignedHere}
                    onClick={() =>
                      dispatch(
                        assignTechnician({
                          bookingId: selectedBooking.id,
                          technicianId: item.technician.id,
                        }),
                      )
                    }
                    className="rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-accent-contrast transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {isAssignedHere ? 'Assigned' : 'Assign Technician'}
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatch(toggleTechnicianShift(item.technician.id))}
                    className="rounded-md border border-border bg-surface-muted px-2.5 py-1 text-[11px] font-medium text-text-muted hover:text-text"
                  >
                    {item.technician.availability === 'Off Shift'
                      ? 'Set Available'
                      : 'Set Off Shift'}
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
