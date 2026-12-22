import { AlertCircle, Plus, RotateCcw } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  resetAndClearMockData,
  useAppDispatch,
  useAppSelector,
} from '../../store';
import {
  createMockBooking,
  setServiceFilter,
  setStatusFilter,
  type ServiceFilter,
  type StatusFilter,
} from '../../store/sahabadSlice';
import type { ServiceType, ServiceZone } from '../../types/domain';

interface SahabadToolbarProps {
  simulationDisclaimer: string;
  conceptFlowNote: string;
}

const SERVICE_FILTERS: Array<{ value: ServiceFilter; label: string }> = [
  { value: 'ALL', label: 'All Services' },
  { value: 'Installation', label: 'Installation' },
  { value: 'Maintenance', label: 'Maintenance' },
  { value: 'Repair', label: 'Repair' },
  { value: 'Delivery', label: 'Delivery' },
];

const STATUS_FILTERS: Array<{ value: StatusFilter; label: string }> = [
  { value: 'ALL', label: 'All Statuses' },
  { value: 'Booked', label: 'Booked' },
  { value: 'Assigned', label: 'Assigned' },
  { value: 'In Progress', label: 'In Progress' },
  { value: 'Completed', label: 'Completed' },
];

const ZONES: ServiceZone[] = [
  'Zone Central',
  'Zone North',
  'Zone East',
  'Zone South',
  'Zone West',
];

const SLOTS = ['09:00–11:00', '10:00–12:00', '13:00–15:00', '14:00–16:00', '16:00–18:00'];

export function SahabadToolbar({
  simulationDisclaimer,
  conceptFlowNote,
}: SahabadToolbarProps) {
  const dispatch = useAppDispatch();
  const serviceFilter = useAppSelector((s) => s.sahabad.serviceFilter);
  const statusFilter = useAppSelector((s) => s.sahabad.statusFilter);
  const validationError = useAppSelector((s) => s.sahabad.validationError);
  const actionNotice = useAppSelector((s) => s.sahabad.actionNotice);

  const [formOpen, setFormOpen] = useState(false);
  const [customerLabel, setCustomerLabel] = useState('Household G (mock)');
  const [serviceType, setServiceType] = useState<ServiceType>('Maintenance');
  const [zone, setZone] = useState<ServiceZone>('Zone Central');
  const [scheduledSlot, setScheduledSlot] = useState('14:00–16:00');
  const [notes, setNotes] = useState('');

  function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    dispatch(
      createMockBooking({
        customerLabel,
        serviceType,
        zone,
        scheduledSlot,
        notes,
      }),
    );
    if (customerLabel.trim() && scheduledSlot.trim()) {
      setCustomerLabel('Household H (mock)');
      setNotes('');
      setFormOpen(false);
    }
  }

  return (
    <div className="space-y-4">
      <div
        role="note"
        aria-label="Simulation and concept flow disclaimers"
        className="space-y-1 rounded-lg border border-accent/40 bg-surface-muted px-4 py-3 text-sm text-text"
      >
        <p className="font-medium">{simulationDisclaimer}</p>
        <p className="text-xs text-text-muted">{conceptFlowNote}</p>
      </div>

      <div className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {SERVICE_FILTERS.map((filter) => {
              const active = serviceFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => dispatch(setServiceFilter(filter.value))}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                    active
                      ? 'border-accent bg-accent text-accent-contrast'
                      : 'border-border bg-surface-muted text-text hover:border-accent'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-expanded={formOpen}
              onClick={() => setFormOpen((prev) => !prev)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-accent-contrast hover:opacity-90"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              {formOpen ? 'Close Form' : 'New Mock Booking'}
            </button>

            <button
              type="button"
              onClick={() => resetAndClearMockData(dispatch)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-text hover:bg-surface-muted"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Mock Data
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-border pt-3">
          {STATUS_FILTERS.map((filter) => {
            const active = statusFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={active}
                onClick={() => dispatch(setStatusFilter(filter.value))}
                className={`rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-accent bg-surface-muted text-accent'
                    : 'border-border bg-surface text-text-muted hover:text-text'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {formOpen && (
          <form
            onSubmit={handleCreate}
            noValidate
            className="grid gap-3 border-t border-border pt-4 sm:grid-cols-3"
          >
            <div>
              <label htmlFor="bk-customer" className="block text-xs font-semibold text-text">
                Customer Label
              </label>
              <input
                id="bk-customer"
                type="text"
                required
                value={customerLabel}
                onChange={(e) => setCustomerLabel(e.target.value)}
                className="mt-1 w-full rounded-md border border-border bg-bg px-2.5 py-1.5 text-sm text-text"
              />
            </div>

            <div>
              <label htmlFor="bk-service" className="block text-xs font-semibold text-text">
                Service Type
              </label>
              <select
                id="bk-service"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value as ServiceType)}
                className="mt-1 w-full rounded-md border border-border bg-bg px-2.5 py-1.5 text-sm text-text"
              >
                <option>Installation</option>
                <option>Maintenance</option>
                <option>Repair</option>
                <option>Delivery</option>
              </select>
            </div>

            <div>
              <label htmlFor="bk-zone" className="block text-xs font-semibold text-text">
                Zone
              </label>
              <select
                id="bk-zone"
                value={zone}
                onChange={(e) => setZone(e.target.value as ServiceZone)}
                className="mt-1 w-full rounded-md border border-border bg-bg px-2.5 py-1.5 text-sm text-text"
              >
                {ZONES.map((z) => (
                  <option key={z} value={z}>{z}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="bk-slot" className="block text-xs font-semibold text-text">
                Scheduled Slot
              </label>
              <select
                id="bk-slot"
                value={scheduledSlot}
                onChange={(e) => setScheduledSlot(e.target.value)}
                className="mt-1 w-full rounded-md border border-border bg-bg px-2.5 py-1.5 font-mono text-sm text-text"
              >
                {SLOTS.map((slot) => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="bk-notes" className="block text-xs font-semibold text-text">
                Service Notes
              </label>
              <input
                id="bk-notes"
                type="text"
                placeholder="Optional note"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-1 w-full rounded-md border border-border bg-bg px-2.5 py-1.5 text-sm text-text"
              />
            </div>

            <div className="sm:col-span-3 flex justify-end">
              <button
                type="submit"
                className="rounded-md bg-accent px-4 py-1.5 text-xs font-semibold text-accent-contrast hover:opacity-90"
              >
                Create Booking
              </button>
            </div>
          </form>
        )}
      </div>

      {validationError && (
        <div role="alert" className="flex items-start gap-2 rounded-md badge-danger px-3.5 py-2 text-sm">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{validationError}</p>
        </div>
      )}

      {actionNotice && (
        <p
          role="status"
          aria-live="polite"
          className="rounded-md border border-border bg-surface-muted px-3.5 py-2 text-sm text-text"
        >
          {actionNotice}
        </p>
      )}
    </div>
  );
}
