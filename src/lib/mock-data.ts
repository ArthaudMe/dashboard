import type {
  Employee,
  Project,
  ContextEntry,
  FeedItem,
  Conflict,
  KnowledgeCategory,
} from "./types";

function daysAgo(days: number, hours = 0): Date {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(d.getHours() - hours);
  return d;
}

function hoursAgo(hours: number): Date {
  const d = new Date();
  d.setHours(d.getHours() - hours);
  return d;
}

// ── Employees ──────────────────────────────────────────────

export const employees: Employee[] = [
  {
    id: "emp-1",
    name: "Lena Chen",
    role: "CEO & Co-founder",
    avatar: "LC",
    department: "Leadership",
    slack_handle: "@lena",
    active_projects: ["proj-1", "proj-4"],
    last_active: hoursAgo(1),
  },
  {
    id: "emp-2",
    name: "Marcus Rivera",
    role: "CTO & Co-founder",
    avatar: "MR",
    department: "Engineering",
    slack_handle: "@marcus",
    active_projects: ["proj-1", "proj-2", "proj-3"],
    last_active: hoursAgo(0.5),
  },
  {
    id: "emp-3",
    name: "Sarah Kim",
    role: "Lead Designer",
    avatar: "SK",
    department: "Design",
    slack_handle: "@sarah.k",
    active_projects: ["proj-1", "proj-4"],
    last_active: hoursAgo(2),
  },
  {
    id: "emp-4",
    name: "James Okafor",
    role: "Senior Backend Engineer",
    avatar: "JO",
    department: "Engineering",
    slack_handle: "@james.o",
    active_projects: ["proj-2", "proj-3"],
    last_active: hoursAgo(3),
  },
  {
    id: "emp-5",
    name: "Priya Patel",
    role: "Frontend Engineer",
    avatar: "PP",
    department: "Engineering",
    slack_handle: "@priya",
    active_projects: ["proj-1", "proj-4"],
    last_active: hoursAgo(1),
  },
  {
    id: "emp-6",
    name: "Tom Nguyen",
    role: "Product Manager",
    avatar: "TN",
    department: "Product",
    slack_handle: "@tom.n",
    active_projects: ["proj-1", "proj-2"],
    last_active: hoursAgo(4),
  },
  {
    id: "emp-7",
    name: "Amara Johnson",
    role: "DevOps Engineer",
    avatar: "AJ",
    department: "Engineering",
    slack_handle: "@amara",
    active_projects: ["proj-3"],
    last_active: hoursAgo(6),
  },
  {
    id: "emp-8",
    name: "David Park",
    role: "Full-stack Engineer",
    avatar: "DP",
    department: "Engineering",
    slack_handle: "@david.p",
    active_projects: ["proj-1", "proj-2"],
    last_active: hoursAgo(2),
  },
  {
    id: "emp-9",
    name: "Elena Vasquez",
    role: "Head of Marketing",
    avatar: "EV",
    department: "Marketing",
    slack_handle: "@elena.v",
    active_projects: ["proj-4"],
    last_active: hoursAgo(5),
  },
  {
    id: "emp-10",
    name: "Ryan Cooper",
    role: "Account Executive",
    avatar: "RC",
    department: "Sales",
    slack_handle: "@ryan.c",
    active_projects: [],
    last_active: hoursAgo(8),
  },
  {
    id: "emp-11",
    name: "Mia Zhang",
    role: "UX Researcher",
    avatar: "MZ",
    department: "Design",
    slack_handle: "@mia.z",
    active_projects: ["proj-4"],
    last_active: hoursAgo(3),
  },
  {
    id: "emp-12",
    name: "Alex Thornton",
    role: "QA Engineer",
    avatar: "AT",
    department: "Engineering",
    slack_handle: "@alex.t",
    active_projects: ["proj-1", "proj-2"],
    last_active: hoursAgo(1),
  },
];

// ── Projects ───────────────────────────────────────────────

export const projects: Project[] = [
  {
    id: "proj-1",
    name: "Platform v2",
    status: "active",
    description:
      "Major platform rewrite with new dashboard, improved API performance, and real-time collaboration features. Targeting Q2 launch.",
    members: ["emp-2", "emp-3", "emp-5", "emp-6", "emp-8", "emp-12"],
    sources: [
      {
        source: "notion",
        url: "#",
        title: "Platform v2 – Product Spec",
        timestamp: daysAgo(5),
      },
      {
        source: "slack",
        url: "#",
        title: "#platform-v2 channel",
        timestamp: hoursAgo(2),
      },
    ],
    confidence: 0.94,
    last_updated: hoursAgo(2),
  },
  {
    id: "proj-2",
    name: "API Redesign",
    status: "active",
    description:
      "Migrating from REST to GraphQL for core endpoints. Includes new rate limiting, improved auth, and versioned schema.",
    members: ["emp-2", "emp-4", "emp-6", "emp-8", "emp-12"],
    sources: [
      {
        source: "notion",
        url: "#",
        title: "API Redesign RFC",
        timestamp: daysAgo(10),
      },
      {
        source: "slack",
        url: "#",
        title: "#api-redesign channel",
        timestamp: hoursAgo(6),
      },
    ],
    confidence: 0.87,
    last_updated: hoursAgo(6),
  },
  {
    id: "proj-3",
    name: "Mobile App",
    status: "planned",
    description:
      "Native iOS and Android apps using React Native. MVP scope: view dashboards, receive notifications, basic data entry.",
    members: ["emp-2", "emp-4", "emp-7"],
    sources: [
      {
        source: "notion",
        url: "#",
        title: "Mobile App Brief",
        timestamp: daysAgo(3),
      },
      {
        source: "slack",
        url: "#",
        title: "#mobile-exploration",
        timestamp: daysAgo(1),
      },
    ],
    confidence: 0.72,
    last_updated: daysAgo(1),
  },
  {
    id: "proj-4",
    name: "Onboarding Revamp",
    status: "active",
    description:
      "Redesigning the onboarding experience. New interactive walkthrough, simplified setup wizard, and improved time-to-value metrics.",
    members: ["emp-1", "emp-3", "emp-5", "emp-9", "emp-11"],
    sources: [
      {
        source: "notion",
        url: "#",
        title: "Onboarding Revamp – Design Doc",
        timestamp: daysAgo(7),
      },
      {
        source: "slack",
        url: "#",
        title: "#onboarding-redesign",
        timestamp: hoursAgo(4),
      },
    ],
    confidence: 0.91,
    last_updated: hoursAgo(4),
  },
];

// ── Context Entries ────────────────────────────────────────

export const contextEntries: ContextEntry[] = [
  {
    id: "ctx-1",
    category: "company",
    title: "Company Mission",
    content:
      "Arcline builds intelligent workflow automation for B2B SaaS teams. Our mission is to eliminate repetitive operational work so teams can focus on what matters.",
    sources: [
      {
        source: "notion",
        url: "#",
        title: "Company Wiki – About",
        timestamp: daysAgo(30),
      },
    ],
    confidence: 0.98,
    last_updated: daysAgo(30),
  },
  {
    id: "ctx-2",
    category: "company",
    title: "Company Values",
    content:
      "1. Ship fast, learn faster\n2. Default to transparency\n3. Own the outcome\n4. Build for the user, not the demo",
    sources: [
      {
        source: "notion",
        url: "#",
        title: "Company Wiki – Values",
        timestamp: daysAgo(60),
      },
    ],
    confidence: 0.98,
    last_updated: daysAgo(60),
  },
  {
    id: "ctx-3",
    category: "company",
    title: "Key Metrics",
    content:
      "ARR: $1.2M (growing 15% MoM)\nActive customers: 47\nTeam size: 12\nRunway: 18 months\nNPS: 62",
    sources: [
      {
        source: "notion",
        url: "#",
        title: "Board Deck – March 2026",
        timestamp: daysAgo(5),
      },
      {
        source: "slack",
        url: "#",
        title: "#leadership – metrics update",
        timestamp: daysAgo(3),
      },
    ],
    confidence: 0.89,
    last_updated: daysAgo(3),
  },
  {
    id: "ctx-4",
    category: "team",
    title: "Engineering Team",
    content:
      "5 engineers led by Marcus Rivera (CTO). Stack: TypeScript, Next.js, PostgreSQL, AWS. Weekly sprints with Thursday demos.",
    sources: [
      {
        source: "slack",
        url: "#",
        title: "#engineering – team intro",
        timestamp: daysAgo(14),
      },
      {
        source: "notion",
        url: "#",
        title: "Eng Team Wiki",
        timestamp: daysAgo(7),
      },
    ],
    confidence: 0.92,
    last_updated: daysAgo(2),
  },
  {
    id: "ctx-5",
    category: "team",
    title: "Design Team",
    content:
      "2 designers: Sarah Kim (Lead Designer) and Mia Zhang (UX Researcher). Using Figma for design, Maze for user testing.",
    sources: [
      {
        source: "notion",
        url: "#",
        title: "Design Team Wiki",
        timestamp: daysAgo(10),
      },
    ],
    confidence: 0.85,
    last_updated: daysAgo(10),
  },
  {
    id: "ctx-6",
    category: "team",
    title: "Go-to-Market Team",
    content:
      "Elena Vasquez (Marketing) and Ryan Cooper (Sales). Focus on product-led growth with targeted outbound for enterprise.",
    sources: [
      {
        source: "slack",
        url: "#",
        title: "#gtm-strategy",
        timestamp: daysAgo(5),
      },
    ],
    confidence: 0.78,
    last_updated: daysAgo(5),
  },
  {
    id: "ctx-7",
    category: "process",
    title: "Sprint Cadence",
    content:
      "1-week sprints, Monday to Friday.\n- Monday: Sprint planning (30 min)\n- Wednesday: Mid-sprint check-in (15 min async in Slack)\n- Thursday: Demo day (45 min)\n- Friday: Retro (30 min, bi-weekly)",
    sources: [
      {
        source: "notion",
        url: "#",
        title: "Engineering Processes",
        timestamp: daysAgo(20),
      },
      {
        source: "slack",
        url: "#",
        title: "#engineering – sprint update",
        timestamp: daysAgo(1),
      },
    ],
    confidence: 0.95,
    last_updated: daysAgo(1),
  },
  {
    id: "ctx-8",
    category: "process",
    title: "Deployment Process",
    content:
      "CI/CD via GitHub Actions. PRs require 1 review. Main branch auto-deploys to staging. Production deploys are manual via Slack command /deploy.",
    sources: [
      {
        source: "notion",
        url: "#",
        title: "Deploy Runbook",
        timestamp: daysAgo(15),
      },
    ],
    confidence: 0.93,
    last_updated: daysAgo(15),
  },
  {
    id: "ctx-9",
    category: "decision",
    title: "Adopted GraphQL over REST",
    content:
      "Decision made 2 weeks ago. Rationale: better type safety, reduced over-fetching for mobile, easier schema evolution. Using Apollo Server + Codegen.",
    sources: [
      {
        source: "notion",
        url: "#",
        title: "API Redesign RFC",
        timestamp: daysAgo(14),
      },
      {
        source: "slack",
        url: "#",
        title: "#engineering – RFC discussion",
        timestamp: daysAgo(12),
      },
    ],
    confidence: 0.96,
    last_updated: daysAgo(12),
  },
  {
    id: "ctx-10",
    category: "decision",
    title: "Moved to Bi-weekly Releases",
    content:
      "Switching from weekly to bi-weekly releases starting this month. Reason: more QA time, fewer hotfixes. Each release has a designated release captain.",
    sources: [
      {
        source: "slack",
        url: "#",
        title: "#engineering – release cadence",
        timestamp: daysAgo(4),
      },
      {
        source: "notion",
        url: "#",
        title: "Release Process Update",
        timestamp: daysAgo(3),
      },
    ],
    confidence: 0.88,
    last_updated: daysAgo(3),
  },
  {
    id: "ctx-11",
    category: "product",
    title: "Platform v2 – Target Launch",
    content:
      "Targeting end of Q2 2026 for Platform v2 launch. Phase 1 (new dashboard) by April 15. Phase 2 (real-time collab) by May 30. Full launch June 15.",
    sources: [
      {
        source: "notion",
        url: "#",
        title: "Platform v2 Timeline",
        timestamp: daysAgo(5),
      },
    ],
    confidence: 0.82,
    last_updated: daysAgo(5),
  },
  {
    id: "ctx-12",
    category: "product",
    title: "Mobile App Scope",
    content:
      "MVP: read-only dashboards + push notifications. V1.1: data entry + offline mode. No timeline committed yet – pending Platform v2 progress.",
    sources: [
      {
        source: "notion",
        url: "#",
        title: "Mobile App Brief",
        timestamp: daysAgo(3),
      },
    ],
    confidence: 0.65,
    last_updated: daysAgo(3),
  },
];

// ── Feed Items ─────────────────────────────────────────────

export const feedItems: FeedItem[] = [
  {
    id: "feed-1",
    type: "slack_message",
    source: "slack",
    actor: { name: "Marcus Rivera", avatar: "MR" },
    title: "Posted in #platform-v2",
    summary:
      "Dashboard migration is at 80%. New chart components are rendering correctly. Need to sort out the WebSocket connection for real-time updates.",
    timestamp: hoursAgo(1),
    metadata: { channel: "#platform-v2" },
  },
  {
    id: "feed-2",
    type: "notion_page_updated",
    source: "notion",
    actor: { name: "Tom Nguyen", avatar: "TN" },
    title: "Updated: Platform v2 – Sprint Board",
    summary:
      'Moved 3 tickets to "In Review". Updated story point estimates for real-time collab features.',
    timestamp: hoursAgo(2),
  },
  {
    id: "feed-3",
    type: "conflict_detected",
    source: "slack",
    actor: { name: "Mio", avatar: "MI" },
    title: "Conflict: Platform v2 launch date",
    summary:
      "Notion doc says April 15 for Phase 1, but Marcus mentioned April 22 in Slack standup yesterday.",
    timestamp: hoursAgo(3),
    metadata: { conflict_id: "conf-1" },
  },
  {
    id: "feed-4",
    type: "slack_message",
    source: "slack",
    actor: { name: "Priya Patel", avatar: "PP" },
    title: "Posted in #onboarding-redesign",
    summary:
      "Finished the new walkthrough component. Using Framer Motion for the step transitions. PR is up for review.",
    timestamp: hoursAgo(4),
  },
  {
    id: "feed-5",
    type: "notion_page_created",
    source: "notion",
    actor: { name: "Sarah Kim", avatar: "SK" },
    title: "Created: Onboarding v2 – Visual Spec",
    summary:
      "New design spec for the onboarding flow. Includes mockups for all 5 steps, mobile considerations, and animation guidelines.",
    timestamp: hoursAgo(5),
  },
  {
    id: "feed-6",
    type: "context_updated",
    source: "slack",
    actor: { name: "Mio", avatar: "MI" },
    title: "Context Updated: Sprint Cadence",
    summary:
      "Updated sprint cadence entry. Wednesday async check-ins confirmed as standard practice based on multiple Slack references.",
    timestamp: hoursAgo(6),
  },
  {
    id: "feed-7",
    type: "slack_message",
    source: "slack",
    actor: { name: "James Okafor", avatar: "JO" },
    title: "Posted in #api-redesign",
    summary:
      "GraphQL schema for the auth module is done. Rate limiter middleware is working. Starting on the subscription layer tomorrow.",
    timestamp: hoursAgo(8),
  },
  {
    id: "feed-8",
    type: "notion_page_updated",
    source: "notion",
    actor: { name: "Elena Vasquez", avatar: "EV" },
    title: "Updated: Marketing – Q2 Campaign Plan",
    summary:
      "Added budget allocations for Platform v2 launch campaign. Updated timeline to align with new release schedule.",
    timestamp: hoursAgo(10),
  },
  {
    id: "feed-9",
    type: "slack_message",
    source: "slack",
    actor: { name: "Amara Johnson", avatar: "AJ" },
    title: "Posted in #devops",
    summary:
      "Staging environment is now running the new container setup. Memory usage is down 30%. Will monitor for 48h before proposing for prod.",
    timestamp: hoursAgo(12),
  },
  {
    id: "feed-10",
    type: "conflict_detected",
    source: "notion",
    actor: { name: "Mio", avatar: "MI" },
    title: "Conflict: Sarah Kim's role title",
    summary:
      'Notion org chart says "Senior Designer" but Slack profile and recent messages say "Lead Designer".',
    timestamp: hoursAgo(14),
    metadata: { conflict_id: "conf-2" },
  },
  {
    id: "feed-11",
    type: "notion_page_created",
    source: "notion",
    actor: { name: "Lena Chen", avatar: "LC" },
    title: "Created: Board Meeting Notes – March",
    summary:
      "Notes from March board meeting. Key topics: Q1 performance review, fundraising timeline, hiring plan for Q2.",
    timestamp: hoursAgo(18),
  },
  {
    id: "feed-12",
    type: "slack_message",
    source: "slack",
    actor: { name: "David Park", avatar: "DP" },
    title: "Posted in #platform-v2",
    summary:
      "Real-time collab POC is working locally. Using WebSocket + CRDT for conflict-free editing. Demo at Thursday's meeting.",
    timestamp: hoursAgo(20),
  },
  {
    id: "feed-13",
    type: "context_updated",
    source: "notion",
    actor: { name: "Mio", avatar: "MI" },
    title: "Context Updated: Key Metrics",
    summary:
      "Updated ARR to $1.2M and active customers to 47 based on latest board deck data.",
    timestamp: hoursAgo(22),
  },
  {
    id: "feed-14",
    type: "slack_message",
    source: "slack",
    actor: { name: "Alex Thornton", avatar: "AT" },
    title: "Posted in #qa",
    summary:
      "Regression test suite for dashboard v2 is passing. Found 2 edge cases in chart rendering – filed tickets.",
    timestamp: hoursAgo(24),
  },
  {
    id: "feed-15",
    type: "notion_page_updated",
    source: "notion",
    actor: { name: "Tom Nguyen", avatar: "TN" },
    title: "Updated: API Redesign – Migration Plan",
    summary:
      "Added rollback strategy section. Included performance benchmarks comparing REST vs GraphQL for top 10 endpoints.",
    timestamp: hoursAgo(26),
  },
  {
    id: "feed-16",
    type: "slack_message",
    source: "slack",
    actor: { name: "Ryan Cooper", avatar: "RC" },
    title: "Posted in #sales",
    summary:
      "Closed the Meridian deal! $48K ARR. They want early access to the GraphQL API – flagged to Marcus.",
    timestamp: hoursAgo(28),
  },
  {
    id: "feed-17",
    type: "conflict_detected",
    source: "slack",
    actor: { name: "Mio", avatar: "MI" },
    title: "Conflict: API Redesign timeline",
    summary:
      'Notion RFC says "GraphQL migration complete by May 1" but James mentioned in Slack it\'s "more like mid-May realistically".',
    timestamp: hoursAgo(30),
    metadata: { conflict_id: "conf-3" },
  },
  {
    id: "feed-18",
    type: "notion_page_created",
    source: "notion",
    actor: { name: "Mia Zhang", avatar: "MZ" },
    title: "Created: User Research – Onboarding Pain Points",
    summary:
      "Analysis of 12 user interviews. Top issues: unclear value prop in first 2 minutes, too many setup steps, lack of progress indicators.",
    timestamp: hoursAgo(32),
  },
  {
    id: "feed-19",
    type: "slack_message",
    source: "slack",
    actor: { name: "Lena Chen", avatar: "LC" },
    title: "Posted in #general",
    summary:
      "Team – great Q1! ARR crossed $1M in February. Let's keep the momentum. Lunch on me Friday.",
    timestamp: daysAgo(2),
  },
  {
    id: "feed-20",
    type: "context_updated",
    source: "slack",
    actor: { name: "Mio", avatar: "MI" },
    title: "Context Updated: Bi-weekly Releases",
    summary:
      "New decision recorded: team is moving from weekly to bi-weekly releases. First bi-weekly release starts next Monday.",
    timestamp: daysAgo(2, 4),
  },
  {
    id: "feed-21",
    type: "notion_page_updated",
    source: "notion",
    actor: { name: "Marcus Rivera", avatar: "MR" },
    title: "Updated: Mobile App Brief",
    summary:
      "Refined MVP scope. Removed offline mode from v1 – will be v1.1 feature. Added push notification spec.",
    timestamp: daysAgo(2, 6),
  },
  {
    id: "feed-22",
    type: "slack_message",
    source: "slack",
    actor: { name: "Sarah Kim", avatar: "SK" },
    title: "Posted in #design",
    summary:
      "Sharing the new design system update. We now have consistent spacing tokens and a refreshed color palette for v2.",
    timestamp: daysAgo(2, 8),
  },
  {
    id: "feed-23",
    type: "conflict_detected",
    source: "notion",
    actor: { name: "Mio", avatar: "MI" },
    title: "Conflict: Mobile App MVP scope",
    summary:
      "Notion brief says push notifications are in MVP, but Marcus said in Slack 'let's punt notifications to v1.1'.",
    timestamp: daysAgo(2, 10),
    metadata: { conflict_id: "conf-4" },
  },
  {
    id: "feed-24",
    type: "slack_message",
    source: "slack",
    actor: { name: "James Okafor", avatar: "JO" },
    title: "Posted in #engineering",
    summary:
      "Ran load tests on the new auth endpoint. 3,200 RPS with p99 latency under 45ms. Huge improvement over the old REST endpoint.",
    timestamp: daysAgo(2, 12),
  },
  {
    id: "feed-25",
    type: "notion_page_created",
    source: "notion",
    actor: { name: "Tom Nguyen", avatar: "TN" },
    title: "Created: Sprint 24 Retrospective",
    summary:
      "What went well: shipped dashboard charts ahead of schedule. What to improve: better async communication on blockers.",
    timestamp: daysAgo(2, 14),
  },
  {
    id: "feed-26",
    type: "slack_message",
    source: "slack",
    actor: { name: "Priya Patel", avatar: "PP" },
    title: "Posted in #frontend",
    summary:
      "Migrated the last 3 components from class components to hooks. Technical debt is officially at zero for the frontend.",
    timestamp: daysAgo(2, 16),
  },
  {
    id: "feed-27",
    type: "context_updated",
    source: "notion",
    actor: { name: "Mio", avatar: "MI" },
    title: "Context Updated: Engineering Team",
    summary:
      "Updated engineering team context. Alex Thornton confirmed as QA Engineer. Team size now 5 engineers + 1 QA.",
    timestamp: daysAgo(2, 18),
  },
  {
    id: "feed-28",
    type: "conflict_detected",
    source: "slack",
    actor: { name: "Mio", avatar: "MI" },
    title: "Conflict: Story points for real-time collab",
    summary:
      "Notion sprint board estimates 8 points for real-time collab, but David said in standup 'this is closer to 13 points realistically'.",
    timestamp: daysAgo(2, 20),
    metadata: { conflict_id: "conf-5" },
  },
  {
    id: "feed-29",
    type: "slack_message",
    source: "slack",
    actor: { name: "Elena Vasquez", avatar: "EV" },
    title: "Posted in #marketing",
    summary:
      "Landing page A/B test results: Variant B (with demo video) has 34% higher conversion. Shipping it as default.",
    timestamp: daysAgo(2, 22),
  },
  {
    id: "feed-30",
    type: "notion_page_updated",
    source: "notion",
    actor: { name: "Lena Chen", avatar: "LC" },
    title: "Updated: Hiring Plan – Q2 2026",
    summary:
      "Added two new roles: Senior Mobile Engineer and Growth Marketer. Both targeted for April start.",
    timestamp: daysAgo(2, 24),
  },
];

// ── Conflicts ──────────────────────────────────────────────

export const initialConflicts: Conflict[] = [
  {
    id: "conf-1",
    status: "pending",
    entity_type: "project",
    entity_id: "proj-1",
    field: "Phase 1 launch date",
    current_value: "April 15, 2026",
    current_source: {
      source: "notion",
      url: "#",
      title: "Platform v2 Timeline",
      timestamp: daysAgo(5),
    },
    new_value: "April 22, 2026",
    new_source: {
      source: "slack",
      url: "#",
      title: "#platform-v2 – Marcus Rivera",
      timestamp: hoursAgo(3),
    },
    confidence: 0.76,
    suggested_resolution:
      "Update to April 22. Marcus (CTO) mentioned the delay in context of new scope added for accessibility compliance. The Notion doc hasn't been updated yet.",
    detected_at: hoursAgo(3),
  },
  {
    id: "conf-2",
    status: "pending",
    entity_type: "employee",
    entity_id: "emp-3",
    field: "Role title",
    current_value: "Senior Designer",
    current_source: {
      source: "notion",
      url: "#",
      title: "Org Chart – Design Team",
      timestamp: daysAgo(30),
    },
    new_value: "Lead Designer",
    new_source: {
      source: "slack",
      url: "#",
      title: "Slack profile & recent messages",
      timestamp: hoursAgo(14),
    },
    confidence: 0.88,
    suggested_resolution:
      "Update to 'Lead Designer'. Sarah's Slack profile, email signature, and recent introductions all use 'Lead Designer'. The Notion org chart is likely outdated.",
    detected_at: hoursAgo(14),
  },
  {
    id: "conf-3",
    status: "pending",
    entity_type: "project",
    entity_id: "proj-2",
    field: "Migration completion date",
    current_value: "May 1, 2026",
    current_source: {
      source: "notion",
      url: "#",
      title: "API Redesign RFC",
      timestamp: daysAgo(10),
    },
    new_value: "Mid-May 2026",
    new_source: {
      source: "slack",
      url: "#",
      title: "#api-redesign – James Okafor",
      timestamp: hoursAgo(30),
    },
    confidence: 0.71,
    suggested_resolution:
      "Update to 'May 15, 2026'. James is the technical lead on this project and his assessment is based on current velocity. The RFC target was set before the auth module complexity was fully understood.",
    detected_at: hoursAgo(30),
  },
  {
    id: "conf-4",
    status: "pending",
    entity_type: "project",
    entity_id: "proj-3",
    field: "MVP scope – push notifications",
    current_value: "Included in MVP",
    current_source: {
      source: "notion",
      url: "#",
      title: "Mobile App Brief",
      timestamp: daysAgo(3),
    },
    new_value: "Moved to v1.1",
    new_source: {
      source: "slack",
      url: "#",
      title: "#mobile-exploration – Marcus Rivera",
      timestamp: daysAgo(2, 10),
    },
    confidence: 0.82,
    suggested_resolution:
      "Update to 'v1.1'. Marcus (CTO, project lead) explicitly said to punt notifications. The Notion brief should be updated to reflect the reduced MVP scope.",
    detected_at: daysAgo(2, 10),
  },
  {
    id: "conf-5",
    status: "pending",
    entity_type: "project",
    entity_id: "proj-1",
    field: "Story points – real-time collab feature",
    current_value: "8 story points",
    current_source: {
      source: "notion",
      url: "#",
      title: "Sprint Board – Platform v2",
      timestamp: daysAgo(4),
    },
    new_value: "13 story points",
    new_source: {
      source: "slack",
      url: "#",
      title: "#platform-v2 standup – David Park",
      timestamp: daysAgo(2, 20),
    },
    confidence: 0.68,
    suggested_resolution:
      "Update to 13 points. David (implementing the feature) identified additional complexity in CRDT conflict resolution. The original 8-point estimate was made before the technical spike.",
    detected_at: daysAgo(2, 20),
  },
  {
    id: "conf-6",
    status: "resolved",
    entity_type: "context",
    entity_id: "ctx-10",
    field: "Release cadence",
    current_value: "Weekly releases",
    current_source: {
      source: "notion",
      url: "#",
      title: "Engineering Processes",
      timestamp: daysAgo(20),
    },
    new_value: "Bi-weekly releases",
    new_source: {
      source: "slack",
      url: "#",
      title: "#engineering – Marcus Rivera",
      timestamp: daysAgo(4),
    },
    confidence: 0.95,
    suggested_resolution:
      "Updated to bi-weekly releases per team decision. Notion doc has been updated accordingly.",
    detected_at: daysAgo(4),
  },
];

// ── Knowledge Tree ─────────────────────────────────────────

export const knowledgeTree: KnowledgeCategory[] = [
  {
    id: "cat-company",
    label: "Company",
    icon: "building",
    children: [
      { id: "ctx-1", type: "context", label: "Mission" },
      { id: "ctx-2", type: "context", label: "Values" },
      { id: "ctx-3", type: "context", label: "Key Metrics" },
    ],
  },
  {
    id: "cat-team",
    label: "Team",
    icon: "users",
    children: employees.map((e) => ({
      id: e.id,
      type: "employee" as const,
      label: e.name,
    })),
  },
  {
    id: "cat-projects",
    label: "Projects",
    icon: "folder",
    children: projects.map((p) => ({
      id: p.id,
      type: "project" as const,
      label: p.name,
    })),
  },
  {
    id: "cat-processes",
    label: "Processes",
    icon: "workflow",
    children: [
      { id: "ctx-7", type: "context", label: "Sprint Cadence" },
      { id: "ctx-8", type: "context", label: "Deployment Process" },
    ],
  },
  {
    id: "cat-decisions",
    label: "Decisions",
    icon: "scale",
    children: [
      { id: "ctx-9", type: "context", label: "Adopted GraphQL over REST" },
      { id: "ctx-10", type: "context", label: "Bi-weekly Releases" },
    ],
  },
];

// ── Helper functions ───────────────────────────────────────

export function getEmployee(id: string): Employee | undefined {
  return employees.find((e) => e.id === id);
}

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function getContextEntry(id: string): ContextEntry | undefined {
  return contextEntries.find((c) => c.id === id);
}

export function getKnowledgeDetail(
  nodeId: string,
  nodeType: string
): Employee | Project | ContextEntry | undefined {
  switch (nodeType) {
    case "employee":
      return getEmployee(nodeId);
    case "project":
      return getProject(nodeId);
    case "context":
      return getContextEntry(nodeId);
    default:
      return undefined;
  }
}
