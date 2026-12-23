export type Evidence = 'verified' | 'reported' | 'unknown';

export type ProjectStatus =
  | 'production'
  | 'independent'
  | 'prototype'
  | 'in-progress'
  | 'archived';

export type Contribution = 'individual' | 'team' | 'contributor';

export type Disclosure =
  | 'public'
  | 'sanitized-only'
  | 'needs-approval'
  | 'do-not-publish';

export type FeatureState = 'implemented' | 'partial' | 'planned';

export type LinkKind = 'web' | 'email' | 'whatsapp' | 'internal';

export type Locale = 'en' | 'id';
export type ThemeMode = 'light' | 'dark';

export interface ContactChannel {
  id: 'email' | 'whatsapp' | 'linkedin' | 'instagram' | 'github';
  kind: LinkKind;
  label: string;
  value: string;
  href: string;
  external: boolean;
  valueVerified: boolean;
  publicationConsent: boolean;
}

export interface Profile {
  name: string;
  targetRole: string;
  positioningMain: string;
  positioningSupporting: string;
  education: string;
  experienceNote: string;
  showGithub: boolean;
  channels: ContactChannel[];
}

export interface ProgressComponentItem {
  name: string;
  progress: string;
  note: string;
}

export interface ProgressNoteData {
  statement: string;
  qualifier: string;
  evidence: Evidence;
  overall: string;
  components: ProgressComponentItem[];
  separationNote: string;
}

export interface FeatureRow {
  id: string;
  name: string;
  app: string;
  state: FeatureState;
}

export interface AppArchitectureRow {
  app: string;
  primaryUsers: string;
  responsibilities: string;
  stateNote: string;
}

export interface PersonaItem {
  role: string;
  goals: string[];
  painPoints: string[];
}

export interface RolePermissionRow {
  capability: string;
  customer: string;
  technician: string;
  admin: string;
}

export interface DecisionRecordItem {
  id: string;
  decision: string;
  context: string;
  alternatives: string[];
  why: string;
  tradeOff: string;
}

export interface DiagramMeta {
  id: string;
  title: string;
  caption: string;
  steps: string[];
}

export interface CaseStudyP04Data {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  status: ProjectStatus;
  statusConfirmed: boolean;
  contribution: Contribution;
  contributionConfirmed: boolean;
  disclosure: Disclosure;
  confidential: boolean;
  categories: string[];
  simulationStack: string[];
  apiNote: string;
  availabilityNote: string;
  simulationDisclaimer: string;
  conceptFlowNote: string;
  overview: string[];
  progress: ProgressNoteData;
  apps: AppArchitectureRow[];
  features: FeatureRow[];
  personas: PersonaItem[];
  permissionsNote: string;
  permissions: RolePermissionRow[];
  decisions: DecisionRecordItem[];
  locationAndPrivacy: string[];
  futureScalability: string[];
  limitations: string[];
  whatILearned: string[];
  diagrams: Record<'architecture' | 'flow', DiagramMeta>;
  toc: Array<{ id: string; label: string }>;
}

export type ServiceType = 'Installation' | 'Maintenance' | 'Repair' | 'Delivery';

export type ServiceZone =
  | 'Zone Central'
  | 'Zone North'
  | 'Zone East'
  | 'Zone South'
  | 'Zone West';

export type BookingStatus = 'Booked' | 'Assigned' | 'In Progress' | 'Completed';

export type TechnicianAvailability = 'Available' | 'On Duty' | 'Off Shift';

export interface CoordinatesKm {
  x: number;
  y: number;
}

export interface FurnitureServiceItem {
  id: string;
  code: string;
  category: ServiceType;
  name: Record<Locale, string>;
  shortDesc: Record<Locale, string>;
  details: Record<Locale, string>;
  estimatedDuration: string;
  crewSize: number;
  baseRateLabel: string;
  toolsIncluded: Record<Locale, string[]>;
  active: boolean;
}

export interface ServiceBooking {
  id: string;
  bookingCode: string;
  customerLabel: string;
  serviceType: ServiceType;
  serviceId?: string;
  serviceTitle?: string;
  roomLabel?: string;
  quantity?: number;
  preferredDate?: string;
  zone: ServiceZone;
  coordsKm: CoordinatesKm;
  scheduledSlot: string;
  status: BookingStatus;
  assignedTechnicianId: string | null;
  notes: string;
}

export interface Technician {
  id: string;
  name: string;
  homeZone: ServiceZone;
  coordsKm: CoordinatesKm;
  specialties: ServiceType[];
  availability: TechnicianAvailability;
  activeJobsCount: number;
  maxDailyJobs: number;
  scheduledSlots: string[];
}

export interface TechnicianRecommendation {
  technician: Technician;
  distanceKm: number;
  sameZone: boolean;
  matchesSpecialty: boolean;
  hasSlotConflict: boolean;
  hasCapacity: boolean;
  eligible: boolean;
  isRecommended: boolean;
  summaryReason: string;
}
