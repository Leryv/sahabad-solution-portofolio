import type {
  CoordinatesKm,
  ServiceBooking,
  Technician,
  TechnicianRecommendation,
} from '../types/domain';

export function computeDistanceKm(a: CoordinatesKm, b: CoordinatesKm): number {
  return Math.round(Math.hypot(a.x - b.x, a.y - b.y) * 10) / 10;
}

export function rankTechniciansForBooking(
  booking: ServiceBooking,
  technicians: readonly Technician[],
): TechnicianRecommendation[] {
  const evaluated: TechnicianRecommendation[] = technicians.map((technician) => {
    const distanceKm = computeDistanceKm(booking.coordsKm, technician.coordsKm);
    const sameZone = technician.homeZone === booking.zone;
    const matchesSpecialty = technician.specialties.includes(booking.serviceType);
    const isAlreadyAssignedHere = booking.assignedTechnicianId === technician.id;
    const hasSlotConflict =
      !isAlreadyAssignedHere && technician.scheduledSlots.includes(booking.scheduledSlot);
    const hasCapacity =
      isAlreadyAssignedHere || technician.activeJobsCount < technician.maxDailyJobs;
    const eligible =
      technician.availability !== 'Off Shift' && hasCapacity && !hasSlotConflict;

    let summaryReason: string;
    if (technician.availability === 'Off Shift') {
      summaryReason = 'Off shift — unavailable for assignment.';
    } else if (hasSlotConflict) {
      summaryReason = `Time slot conflict (${booking.scheduledSlot}).`;
    } else if (!hasCapacity) {
      summaryReason = `Daily job limit reached (${technician.activeJobsCount}/${technician.maxDailyJobs}).`;
    } else {
      const zoneLabel = sameZone ? 'Same zone' : 'Cross-zone';
      const skillLabel = matchesSpecialty ? 'specialty match' : 'generalist fallback';
      summaryReason = `${zoneLabel} · ${skillLabel} · ${distanceKm.toFixed(1)} km away`;
    }

    return {
      technician,
      distanceKm,
      sameZone,
      matchesSpecialty,
      hasSlotConflict,
      hasCapacity,
      eligible,
      isRecommended: false,
      summaryReason,
    };
  });

  evaluated.sort((a, b) => {
    if (a.eligible !== b.eligible) return a.eligible ? -1 : 1;
    if (a.matchesSpecialty !== b.matchesSpecialty) return a.matchesSpecialty ? -1 : 1;
    if (a.sameZone !== b.sameZone) return a.sameZone ? -1 : 1;
    if (a.distanceKm !== b.distanceKm) return a.distanceKm - b.distanceKm;
    if (a.technician.activeJobsCount !== b.technician.activeJobsCount) {
      return a.technician.activeJobsCount - b.technician.activeJobsCount;
    }
    return a.technician.id.localeCompare(b.technician.id);
  });

  const first = evaluated[0];
  if (first && first.eligible) {
    first.isRecommended = true;
  }

  return evaluated;
}
