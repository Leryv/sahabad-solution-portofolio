import { BookingsQueuePanel } from './BookingsQueuePanel';
import { SahabadToolbar } from './SahabadToolbar';
import { TechnicianDispatchPanel } from './TechnicianDispatchPanel';

interface SahabadAdminDemoProps {
  simulationDisclaimer: string;
  conceptFlowNote: string;
}

export function SahabadAdminDemo({
  simulationDisclaimer,
  conceptFlowNote,
}: SahabadAdminDemoProps) {
  return (
    <div className="space-y-6">
      <SahabadToolbar
        simulationDisclaimer={simulationDisclaimer}
        conceptFlowNote={conceptFlowNote}
      />

      <div className="grid gap-5 xl:grid-cols-2">
        <BookingsQueuePanel />
        <TechnicianDispatchPanel />
      </div>
    </div>
  );
}
