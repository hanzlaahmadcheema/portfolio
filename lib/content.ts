import { DATA, type Project } from "@/data/resume";

export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export interface CaseStudy {
  slug: string;
  project: Project;
}

export const CASE_STUDIES: CaseStudy[] = DATA.projects.map((project) => ({
  slug: slugify(project.title),
  project,
}));

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}

export interface ServicePage {
  slug: string;
  title: string;
  summary: string;
  description: string[];
  deliverables: string[];
  projectSlugs: string[];
}

export const SERVICES: ServicePage[] = [
  {
    slug: "web-platform-engineering",
    title: "Web Platform Engineering",
    summary:
      "Plan and build typed, responsive web platforms around the workflows your team needs to run.",
    description: [
      "A useful web platform starts with the real work behind the interface: who enters information, which decisions depend on it, and what must remain correct when a request fails or a user refreshes the page. I shape those requirements into a domain model and a small set of dependable user journeys before building the UI.",
      "For Next.js and React projects, that means choosing server and client boundaries deliberately, keeping secrets on the server, and using typed data contracts between the interface and backend. The result is a platform that can be maintained after launch instead of a one-off screen that only works on the happy path.",
    ],
    deliverables: [
      "Requirements, page flows, and a typed domain model",
      "Responsive React and Next.js interfaces with clear loading and error states",
      "Server-side integrations and documented deployment configuration",
      "A handoff covering operation, known limits, and next steps",
    ],
    projectSlugs: [
      "reqforge-ai-requirements-engineering-platform",
      "pepsi-stock-balance-distribution-route-portal",
    ],
  },
  {
    slug: "ai-automation",
    title: "AI Workflows and Automation",
    summary:
      "Turn unstructured inputs into reviewable outputs with bounded AI steps and a clear human handoff.",
    description: [
      "AI features are most useful when they shorten a specific piece of work and make their output easy to inspect. I design workflows that separate input capture, extraction, validation, and output generation so a model response does not silently become trusted application state.",
      "The implementation can combine structured prompts, schema validation, retries, and streaming UI feedback. Sensitive credentials stay server-side, and users can review or edit generated results before they are exported or used in a downstream workflow.",
    ],
    deliverables: [
      "A defined input and output contract for each model step",
      "Validation and failure paths around generated content",
      "Server-side provider calls with secrets kept out of the browser",
      "Human review and export flows that keep decisions auditable",
    ],
    projectSlugs: ["reqforge-ai-requirements-engineering-platform"],
  },
  {
    slug: "linux-daemons-and-ipc",
    title: "Linux Daemons and IPC",
    summary:
      "Build supervised background services that communicate through explicit, inspectable interfaces.",
    description: [
      "Background processes need clear ownership of state, bounded command handling, and a plan for restarts. I build Linux services around explicit process lifecycles and local interfaces such as Unix domain sockets, with logs and persistence chosen to make recovery understandable.",
      "For agent and messaging integrations, the control path should remain predictable even when the remote service reconnects or a child process exits. Command parsing, authorization, execution, and response delivery are separate steps, which makes the system easier to reason about and safer to operate.",
    ],
    deliverables: [
      "A process and recovery model, including shutdown behavior",
      "Local IPC contracts with validation at the boundary",
      "Persistent state and logs suited to restart recovery",
      "Service configuration and operational instructions",
    ],
    projectSlugs: [
      "wa-agent-deterministic-whatsapp-control-plane",
      "whatsapp-widget-daemon-headless-websocket-ipc",
    ],
  },
  {
    slug: "retail-and-data-systems",
    title: "Retail Operations and Data Systems",
    summary:
      "Replace fragile spreadsheet handoffs with workflows that expose balances, exceptions, and audit history.",
    description: [
      "Operational systems have to reflect how people close a shift, reconcile a route, and correct a record. I map those workflows into explicit state transitions and keep important calculations close to the data they depend on, with a trail that helps staff understand how a total was reached.",
      "The storage choice follows the operating environment. A local-first workflow can use SQLite where network availability is uncertain; a multi-user workflow may use a managed database and server-side authorization. The interface should make mismatches visible and make corrections traceable.",
    ],
    deliverables: [
      "Workflow and data-model review before implementation",
      "Reconciliation views that show expected and actual values",
      "Role-aware data access and audit-friendly change history",
      "Backup, import, and recovery considerations documented for operators",
    ],
    projectSlugs: [
      "franchise-expense-management-system",
      "pepsi-stock-balance-distribution-route-portal",
    ],
  },
];

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface EngineeringArticle {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  projectSlug: string;
  sections: ArticleSection[];
}

export const ARTICLES: EngineeringArticle[] = [
  {
    slug: "deterministic-control-plane-for-cli-agents",
    title: "Designing a Deterministic Control Plane for CLI Agents",
    summary:
      "A practical breakdown of command routing, process supervision, persistence, and failure handling in a remote terminal workflow.",
    publishedAt: "2026-12-06",
    projectSlug: "wa-agent-deterministic-whatsapp-control-plane",
    sections: [
      {
        heading: "Keep the control path predictable",
        paragraphs: [
          "A remote interface for a command-line agent should not need a second model call to decide what a command means. In WA-Agent, incoming WhatsApp messages pass through authentication and normalization, then a command router validates and dispatches an explicit operation. That keeps navigation and process control deterministic.",
          "The boundary is useful even when an AI agent is involved. The agent can produce the instruction, while the control plane owns authorization, allowed paths, command shape, and process lifecycle.",
        ],
        bullets: [
          "Authenticate the sender before interpreting a command.",
          "Parse and validate arguments before starting a process.",
          "Keep execution state separate from message transport state.",
        ],
      },
      {
        heading: "Treat a long-running command as a job",
        paragraphs: [
          "A command that outlives a single request needs an identity, a state transition model, and a cancellation path. WA-Agent records sessions and jobs so a user can resume work, inspect progress, or cancel a running process without relying on a single open connection.",
          "Detached process groups make the lifecycle explicit. Shutdown and cancellation can target the job instead of leaving a shell process behind when the messaging connection changes.",
        ],
      },
      {
        heading: "Persist only what recovery needs",
        paragraphs: [
          "The project uses SQLite in WAL mode for local state. Keeping persistence close to the daemon avoids adding a network dependency to a single-host control plane, while transactions provide a recovery point after a restart.",
          "Persistence does not replace operational visibility. Logs should explain which command was accepted, which job was started, and how it ended without recording credentials or unnecessary private message content.",
        ],
      },
      {
        heading: "Separate delivery from execution",
        paragraphs: [
          "The message renderer turns process output into a response that fits the transport. This separation allows the executor to stream stdout and stderr while the WhatsApp layer decides how to chunk, summarize, or attach longer output.",
          "The general design lesson is to make each boundary testable: message normalization, command validation, job supervision, persistence, and output rendering can each fail differently and should report those failures clearly.",
        ],
      },
    ],
  },
  {
    slug: "reconciliation-workflows-that-show-the-math",
    title: "Reconciliation Workflows Should Show Their Math",
    summary:
      "How to model route inventory and daily expense workflows so operators can see where an expected balance came from.",
    publishedAt: "2026-12-06",
    projectSlug: "pepsi-stock-balance-distribution-route-portal",
    sections: [
      {
        heading: "A balance is the end of a workflow",
        paragraphs: [
          "A stock total is more useful when an operator can trace it back to dispatch, deliveries, returns, and adjustments. The route inventory portal is designed around that sequence: record what left the warehouse, account for field activity, then compare the expected remainder with what came back.",
          "This turns a single number into a set of explainable inputs. When the values disagree, the interface can show which movement needs review instead of asking the operator to trust a hidden calculation.",
        ],
      },
      {
        heading: "Make the invariant visible",
        paragraphs: [
          "For a simple product line, the expected closing quantity can be expressed as opening stock plus received stock minus sold or otherwise dispatched stock, with returns added back according to the workflow. The exact equation depends on the business rules, so those rules should be written down before they are encoded.",
          "The software should preserve both the source entries and the calculated result. That makes a correction reviewable and helps distinguish a data-entry mistake from a rule that no longer matches operations.",
        ],
        bullets: [
          "Define units and the meaning of each movement.",
          "Calculate from recorded transactions rather than editing a total directly.",
          "Surface the variance and the records that contribute to it.",
        ],
      },
      {
        heading: "Choose storage around the operating conditions",
        paragraphs: [
          "The Pepsi Stock Balance project documents SQLite and PostgreSQL support. A local-first workflow can remain usable where route connectivity is intermittent; a shared deployment can use a network database when multiple operators need the same current state.",
          "These options introduce different sync and recovery concerns. The choice should follow the actual deployment model, not a generic preference for one database.",
        ],
      },
      {
        heading: "Test the boundaries with operators",
        paragraphs: [
          "The repository includes workflow and acceptance-testing documents. Those are part of the design: operators can confirm whether the terminology, imports, corrections, and end-of-day checks match the way the work is actually done.",
          "A useful reconciliation screen reduces ambiguity. A useful reconciliation process also makes clear who can correct a record, what gets retained, and how a backup can be restored.",
        ],
      },
    ],
  },
  {
    slug: "auditable-daily-ledgers-for-shift-handoffs",
    title: "Building an Auditable Daily Ledger for Shift Handoffs",
    summary:
      "Design notes for replacing workbook-based expense tracking with role-aware records, reports, and recoverable backups.",
    publishedAt: "2026-12-06",
    projectSlug: "franchise-expense-management-system",
    sections: [
      {
        heading: "Start with the existing workbook",
        paragraphs: [
          "The franchise expense system describes an existing monthly workbook as its source model. That is a useful starting point because it captures the categories, handoffs, and calculations operators already recognize. The first job is to preserve those rules while making them easier to enter and review.",
          "Importing the workbook should therefore be a validation workflow, not a blind upload. Users need to know which rows were accepted, which need correction, and how the imported month compares with the source totals.",
        ],
      },
      {
        heading: "Separate roles from record history",
        paragraphs: [
          "The repository documents Google sign-in, authorized users, and owner, admin, and viewer roles. These controls determine who may enter, review, or administer data. A separate audit trail records what changed and when, so an authorized correction does not erase the history behind a balance.",
          "That separation is important during a shift handoff. A manager can verify a closing record without relying on the same person’s browser state or an editable spreadsheet total.",
        ],
      },
      {
        heading: "Design for recovery as part of the workflow",
        paragraphs: [
          "Reports are not a backup. The project includes export and backup flows so an operator can preserve data independently of the dashboard. Restore procedures should be documented and tested in a safe environment before a real recovery is needed.",
          "When the system uses a managed datastore, security rules and role checks remain part of the data boundary. A hidden button in the interface is not an authorization control.",
        ],
      },
      {
        heading: "Measure outcomes before publishing them",
        paragraphs: [
          "A case study should distinguish implemented workflow changes from measured business outcomes. A statement such as reduced reconciliation time needs a baseline, a measurement window, and a method. Without those records, it is better to describe the system behavior and leave the percentage out.",
          "That discipline makes the portfolio more useful to a buyer: they can see what was built, how it works, and which result still needs operational measurement.",
        ],
      },
    ],
  },
];

export function getArticle(slug: string): EngineeringArticle | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function getService(slug: string): ServicePage | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
