import type { CaseStudyP04Data } from '../types/domain';

export const SIMULATION_DISCLAIMER =
  'Interactive client-side simulation using mock data (Redux state, no database). Not production data.';

export const CONCEPT_FLOW_NOTE =
  'Simplified concept flow — order transitions and dispatch recommendations use illustrative client-side state.';

export const project04: CaseStudyP04Data = {
  slug: 'sahabad-solution',
  number: '04',
  title: 'Sahabad Solution',
  shortTitle: 'Case Study 04',
  summary:
    'A home-service platform in progress with separate customer, technician, and admin applications covering booking, assignment, status tracking, and scheduling.',
  status: 'in-progress',
  statusConfirmed: true,
  contribution: 'individual',
  contributionConfirmed: false,
  disclosure: 'public',
  confidential: false,
  categories: ['Independent Products', 'Mobile Applications', 'System Integration'],
  simulationStack: [
    'React',
    'TypeScript',
    'Ant Design v5',
    'React Router v6',
    'Redux Toolkit',
    'Tailwind CSS',
    'Vite',
  ],
  apiNote: 'Proposed: REST API shared by all three applications (exact per-app stack pending confirmation).',
  availabilityNote:
    'Independent product in progress — interactive Admin Web App dispatch simulation runs client-side',
  simulationDisclaimer: SIMULATION_DISCLAIMER,
  conceptFlowNote: CONCEPT_FLOW_NOTE,
  overview: [
    'Sahabad Solution is a home-service platform concept currently in development, split into three dedicated applications for customers, technicians, and operations administrators.',
    'The Admin Web App coordinates incoming service bookings (installation, maintenance, repair, and delivery), reviews location context, and assigns available technicians while tracking job progression.',
    'Below, explore the documented architecture, feature status table, and an interactive client-side Admin dispatch simulator powered by Redux Toolkit state.',
  ],
  progress: {
    statement:
      'In progress. The admin web application is around 70% complete; the customer and technician mobile applications are still to be built, putting overall progress at roughly 30% (reported by the developer).',
    qualifier: 'reported by the developer',
    evidence: 'reported',
    overall: '~30%',
    components: [
      {
        name: 'Admin Web App',
        progress: '~70%',
        note: 'Most advanced component (reported by the developer).',
      },
      {
        name: 'Customer App (mobile)',
        progress: 'Not started / early',
        note: 'One of the two mobile applications still required.',
      },
      {
        name: 'Technician App (mobile)',
        progress: 'Not started / early',
        note: 'One of the two mobile applications still required.',
      },
    ],
    separationNote:
      'This ~30% figure represents Sahabad Solution overall project progress only and is unrelated to any other project.',
  },
  apps: [
    {
      app: 'Customer App',
      primaryUsers: 'Customers',
      responsibilities:
        'Book services (installation, maintenance, repair, delivery), share location, and track order status.',
      stateNote: 'Still to be built',
    },
    {
      app: 'Technician App',
      primaryUsers: 'Technicians',
      responsibilities:
        'Receive assigned jobs, update job status, and manage schedule across multiple jobs.',
      stateNote: 'Still to be built',
    },
    {
      app: 'Admin Web App',
      primaryUsers: 'Operations Admin',
      responsibilities:
        'Monitor technicians and orders, view locations, get location-based technician recommendations, make assignment decisions, and schedule technicians.',
      stateNote: 'Most advanced (~70%, reported by the developer)',
    },
  ],
  features: [
    { id: 'f-booking', name: 'Service booking', app: 'Customer', state: 'planned' },
    {
      id: 'f-types',
      name: 'Service types (installation, maintenance, repair, delivery)',
      app: 'Customer',
      state: 'planned',
    },
    { id: 'f-assignment', name: 'Technician assignment', app: 'Admin', state: 'planned' },
    {
      id: 'f-monitoring',
      name: 'Technician & order status monitoring',
      app: 'Admin',
      state: 'planned',
    },
    {
      id: 'f-location',
      name: 'Customer/order location information',
      app: 'Customer/Admin',
      state: 'planned',
    },
    {
      id: 'f-recommendation',
      name: 'Location-based technician recommendation',
      app: 'Admin',
      state: 'planned',
    },
    { id: 'f-decision', name: 'Admin assignment decision', app: 'Admin', state: 'planned' },
    {
      id: 'f-scheduling',
      name: 'Technician scheduling / multiple jobs',
      app: 'Technician/Admin',
      state: 'planned',
    },
  ],
  personas: [
    {
      role: 'Customer',
      goals: [
        'Request home services clearly by selecting service type and preferred slot.',
        'See clear status visibility after submitting a booking.',
      ],
      painPoints: [
        'Uncertainty about whether a request has been reviewed or assigned.',
        'Repeated manual follow-ups via chat to confirm arrival schedules.',
      ],
    },
    {
      role: 'Technician',
      goals: [
        'Receive unambiguous job assignments with location and task context.',
        'Manage daily multiple-job schedules without overlapping time slots.',
      ],
      painPoints: [
        'Long cross-zone travel between consecutive bookings.',
        'Manual schedule coordination causing double-booked slots.',
      ],
    },
    {
      role: 'Operations Admin',
      goals: [
        'Review incoming bookings quickly and assign well-matched technicians.',
        'Monitor technician load, availability, and open orders in one place.',
      ],
      painPoints: [
        'Scanning technician schedules and zones manually for every booking.',
        'Risk of assigning technicians already booked on conflicting slots.',
      ],
    },
  ],
  permissionsNote:
    'Design intent only — role-based authorization rules shown below are planned architecture until confirmed implemented.',
  permissions: [
    {
      capability: 'Create service booking',
      customer: 'Own orders',
      technician: '—',
      admin: 'On behalf (planned)',
    },
    {
      capability: 'View booking & location details',
      customer: 'Own orders only',
      technician: 'Assigned jobs only',
      admin: 'All orders',
    },
    {
      capability: 'Assign / reassign technician',
      customer: '—',
      technician: '—',
      admin: 'Allowed',
    },
    {
      capability: 'Update service execution status',
      customer: 'Read only',
      technician: 'Assigned jobs only',
      admin: 'Override / monitor',
    },
  ],
  decisions: [
    {
      id: 'dec-three-apps',
      decision: 'Separate Customer, Technician, and Admin into three focused applications',
      context:
        'Each user role performs distinct workflows across mobile field usage and desktop dispatch coordination.',
      alternatives: [
        'Build a single monolithic web portal shared by all three roles',
        'Handle customer bookings exclusively via manual messaging',
      ],
      why: 'Separating interfaces keeps mobile workflows concise for customers and technicians while giving operations admins a dense dispatch workspace.',
      tradeOff:
        'Higher delivery effort upfront because two mobile apps still remain to be built alongside the admin web app.',
    },
    {
      id: 'dec-admin-assisted',
      decision: 'Assist admin assignment with zone/distance recommendations instead of blind auto-dispatch',
      context:
        'Field exceptions, specialty differences, and real-world travel factors still benefit from human dispatch review.',
      alternatives: [
        'Fully automated assignment with no admin review step',
        'Manual lookup with no ranking assistance',
      ],
      why: 'Surfacing a transparent recommendation (distance, zone, specialty, slot conflict) speeds up decisions while preserving admin control.',
      tradeOff:
        'Requires an admin action step before a booking transitions from Booked to Assigned.',
    },
    {
      id: 'dec-planned-table',
      decision: 'Keep unconfirmed features marked Planned in the public feature table',
      context:
        'Overall admin web progress is reported around 70%, yet individual feature sign-offs have not been documented separately.',
      alternatives: [
        'Infer completed feature rows from the web progress estimate',
        'Hide the feature table entirely until launch',
      ],
      why: 'Marking unconfirmed features as Planned avoids overstating completion while still communicating full product scope.',
      tradeOff:
        'Appears conservative until individual admin features are confirmed as Partial or Implemented.',
    },
  ],
  locationAndPrivacy: [
    'Store only the location fields needed for service fulfillment and dispatch matching.',
    'Share customer location with technicians only after a booking is assigned (design intent).',
    'Avoid broadcasting precise real-time coordinates across unrelated roles.',
  ],
  futureScalability: [
    'Background notification queue for booking confirmations and schedule updates (future).',
    'Database indexes on booking status, scheduled slot, and zone for fast dispatch filtering (future).',
    'External mapping/routing API integration once mobile apps enter development (future).',
  ],
  limitations: [
    'Customer and technician mobile applications are still to be built.',
    'Exact per-app production technology stacks and final order state machine are pending confirmation.',
    'The interactive recommender uses illustrative 2D Euclidean zone coordinates rather than live road-distance routing.',
  ],
  whatILearned: [
    'Structuring multi-role platforms around clear separation of concerns and role-scoped visibility.',
    'Designing transparent recommendation rules that explain why a technician is eligible or ineligible (shift, slot, capacity, zone, specialty).',
    'Reporting in-progress project status honestly without conflating rough progress estimates with finished features.',
  ],
  diagrams: {
    architecture: {
      id: 'diagram-sahabad-architecture',
      title: 'Three-Application Architecture Concept',
      caption:
        'Customer, Technician, and Admin applications communicating through a proposed shared REST API and database. Only the Admin Web App is currently reported as advanced (~70%, reported by the developer).',
      steps: [
        'Customer App (mobile, still to be built): submits bookings and views own order status.',
        'Admin Web App (~70%, reported by the developer): reviews bookings, inspects recommendations, assigns and monitors technicians.',
        'Technician App (mobile, still to be built): receives assigned jobs and updates execution status.',
        'Proposed Shared REST API connects all three applications with role-based authorization.',
        'Shared Database persists bookings, assignments, technicians, and status history.',
      ],
    },
    flow: {
      id: 'diagram-sahabad-flow',
      title: 'Simplified Concept Flow — Booking to Completion',
      caption:
        'Simplified concept flow. Actual production order state transitions will be documented once confirmed.',
      steps: [
        'Booking: Customer creates a service request.',
        'Admin Review: Operations admin inspects location, service type, and recommended technicians.',
        'Technician Assigned: Admin assigns an eligible technician and reserves the time slot.',
        'Service Performed: Technician executes the job on site.',
        'Completed: Service wraps up and the technician slot is released.',
      ],
    },
  },
  toc: [
    { id: 'overview', label: 'Overview & Progress' },
    { id: 'interactive-demo', label: 'Admin Dispatch Demo' },
    { id: 'features', label: 'Feature Status Table' },
    { id: 'diagrams', label: 'Architecture & Flow' },
    { id: 'personas-permissions', label: 'Personas & Permissions' },
    { id: 'decisions', label: 'Technical Decisions' },
    { id: 'notes', label: 'Privacy, Scale & Lessons' },
  ],
};
