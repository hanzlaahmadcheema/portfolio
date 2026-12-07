export interface Project {
  title: string;
  category: "flagship" | "ai" | "daemon";
  href?: string;
  dates: string;
  active: boolean;
  description: string;
  technologies: string[];
  links: {
    icon: string;
    type: string;
    href: string;
  }[];
  proofPoints?: string[];
  architecture?: {
    summary: string;
    tradeoffs: string;
    stackChoice: string;
  };
}

export interface ResumeData {
  name: string;
  initials: string;
  alias: string;
  url: string;
  resumeUrl: string;
  resumeDocxUrl: string;
  location: string;
  locationLink: string;
  timezone: string;
  headline: string;
  overview: string[];
  avatarUrl: string;
  bannerUrl: string;
  skills: string[];
  capabilities: {
    index: string;
    title: string;
    description: string;
    deliverables: string[];
    tags: string[];
  }[];
  contact: {
    email: string;
    tel: string;
    whatsappUrl: string;
    social: Record<string, { name: string; url: string; icon: string }>;
  };
  work: {
    company: string;
    href: string;
    badges: string[];
    location: string;
    title: string;
    start: string;
    end: string;
    description: string;
  }[];
  education: {
    degree: string;
    institution: string;
    location: string;
    start: string;
    end: string;
    coursework: string[];
  }[];
  certifications: {
    issuer: string;
    name: string;
    date: string;
  }[];
  projects: Project[];
}

export const DATA: ResumeData = {
  name: "Hanzla Ahmad",
  initials: "HA",
  alias: "Cheemæ",
  url: "https://hanzlaahmad.com",
  resumeUrl: "/resume.pdf",
  resumeDocxUrl: "/resume.docx",
  location: "Lahore, Pakistan",
  locationLink: "https://www.google.com/maps/place/Lahore,+Pakistan",
  timezone: "Asia/Karachi",
  headline: "Full-Stack & AI Developer",

  // Shared positioning used by the site, resume, and machine-readable profile.
  overview: [
    "I build web platforms, deterministic background services, and AI workflows for teams that need reliable software in daily operations. My work connects modern application interfaces with Linux services, explicit data models, and production deployment practices.",
    "My work includes type-safe client surfaces in Next.js and React, long-running Linux services and IPC bridges, and database-backed operational workflows. I focus on explicit state changes, clear reconciliation paths, and interfaces that surface exceptions for review.",
    "From bare-metal Linux VPS deployment, Docker containerization, and Nginx reverse proxies to edge-distributed databases and cloud pipelines, I own the complete engineering lifecycle from schema design to production monitoring."
  ],

  avatarUrl: "/avatar.jpg",
  bannerUrl: "/banner.png",

  skills: [
    "TypeScript",
    "Next.js",
    "React 19",
    "Python",
    "Node.js",
    "Tailwind CSS",
    "PostgreSQL",
    "SQLite",
    "Prisma ORM",
    "Docker",
    "Linux Systems (Ubuntu)",
    "Nginx Reverse Proxy",
    "Cloudflare Workers & D1",
    "Generative AI & LLMs",
    "RAG & Vector Search",
    "Tailscale Mesh VPN",
    "Bash & Shell Scripting",
    "CI/CD Pipelines",
    "Shopify & Liquid",
    "RESTful & WebSocket APIs",
  ],

  capabilities: [
    {
      index: "01",
      title: "Full-Stack & Modern Web Architecture",
      description:
        "Architecting modern Next.js App Router platforms, React surfaces, type-safe Server Actions, and responsive interfaces.",
      deliverables: [
        "React Server Components (RSC) & Streaming SSR",
        "Type-safe end-to-end data fetching & validations",
        "Responsive, accessible design with Tailwind CSS & micro-motion",
      ],
      tags: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    },
    {
      index: "02",
      title: "Linux Systems, Shell & Headless Daemons",
      description:
        "Low-level daemon engineering, process supervision, Unix Domain Socket IPC, background terminal controllers, and automated shell scripting.",
      deliverables: [
        "Headless long-running service daemons with auto-recovery",
        "Inter-Process Communication (IPC) via Unix Domain Sockets",
        "Linux CLI automation, task supervisors, and telemetry monitors",
      ],
      tags: ["Linux (Ubuntu)", "Bash / Shell", "Unix Sockets IPC", "Node Daemons"],
    },
    {
      index: "03",
      title: "Cloud Infrastructure, DevOps & Edge",
      description:
        "Deploying and securing containerized production software across cloud VPS, edge workers, reverse proxies, and automated deployment pipelines.",
      deliverables: [
        "Docker & Docker Compose container orchestration",
        "Nginx reverse proxy, SSL/TLS certificates & WebSocket routing",
        "Cloudflare Workers, D1 distributed edge databases & Tailscale VPN",
        "Automated CI/CD workflows using GitHub Actions",
      ],
      tags: ["Docker", "Nginx", "VPS Deployment", "Cloudflare", "CI/CD"],
    },
    {
      index: "04",
      title: "Data Persistence & Relational Schemas",
      description:
        "Designing normalized relational models, transactional ledgers, local-first SQLite architectures, and database migration workflows.",
      deliverables: [
        "PostgreSQL & Prisma ORM schema modeling and migrations",
        "High-performance SQLite with Write-Ahead Logging (WAL)",
        "Audit-logged double-entry bookkeeping & multi-shift reconciliations",
      ],
      tags: ["PostgreSQL", "SQLite WAL", "Prisma ORM", "MongoDB"],
    },
    {
      index: "05",
      title: "Generative AI & Autonomous Pipelines",
      description:
        "Integrating multimodal LLMs into operational tooling, building retrieval-augmented generation (RAG) systems, and strict prompt engineering.",
      deliverables: [
        "Automated specification synthesis from unstructured inputs",
        "Semantic search and memory vaults using vector embeddings",
        "Multi-agent operational skills with verified approval gates",
      ],
      tags: ["Gemini 2.0 API", "AI Agents", "Prompt Engineering", "RAG Pipelines"],
    },
    {
      index: "06",
      title: "E-Commerce & Retail POS Operations",
      description:
        "End-to-end commerce platforms, custom Shopify Liquid theme development, and physical Point-of-Sale (POS) hardware synchronization.",
      deliverables: [
        "Custom Shopify Liquid section templates & catalog management",
        "Point-of-Sale (POS) stock deductions & multi-vendor credit ledgers",
        "Automated nightly financial reporting & inventory audits",
      ],
      tags: ["Shopify Liquid", "POS Systems", "Inventory Tracking", "Retail Ops"],
    },
  ],

  contact: {
    email: "hello@hanzlaahmad.com",
    tel: "+92 326 6900001",
    whatsappUrl: "https://wa.me/923266900001?text=Hi%20Hanzla,%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project%20/%20role.",
    social: {
      WhatsApp: {
        name: "WhatsApp",
        url: "https://wa.me/923266900001?text=Hi%20Hanzla,%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project%20/%20role.",
        icon: "message-circle",
      },
      GitHub: {
        name: "GitHub",
        url: "https://github.com/hanzlaahmadcheema",
        icon: "github",
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/hanzlaahmadcheema",
        icon: "linkedin",
      },
      Email: {
        name: "Email",
        url: "mailto:hello@hanzlaahmad.com",
        icon: "mail",
      },
    },
  },

  work: [
    {
      company: "HA Entertainment",
      href: "https://linkedin.com/in/hanzlaahmadcheema",
      badges: ["Production", "Venture"],
      location: "Lahore, Pakistan",
      title: "Founder & Lead Systems Engineer",
      start: "Jun 2020",
      end: "Present",
      description:
        "Architected and deployed full-stack media infrastructure and custom operational software. Directed continuous deployment pipelines across Vercel and VPS servers, managed DNS/SSL, and integrated scalable REST backends with responsive web surfaces.",
    },
    {
      company: "MedBills MBS",
      href: "https://linkedin.com/in/hanzlaahmadcheema",
      badges: ["Enterprise", "Remote"],
      location: "Lahore, Pakistan",
      title: "Information Technology Administrator",
      start: "Nov 2025",
      end: "Oct 2026",
      description:
        "Overseeing core IT operations and mission-critical web infrastructure. Designed and launched a high-accessibility medical portal with structured data workflows, role-based controls, and operational troubleshooting.",
    },
    {
      company: "Ajwa Mart Sweets & Bakers",
      href: "https://linkedin.com/in/hanzlaahmadcheema",
      badges: ["Retail Operations"],
      location: "Chichawatni, Pakistan",
      title: "IT Systems & POS Specialist",
      start: "Jul 2021",
      end: "Present",
      description:
        "Engineered remote Point-of-Sale (POS) synchronization and stock inventory tracking. Built custom Shopify theme sections and automated daily sales reconciliation reports.",
    },
    {
      company: "IT Beam",
      href: "https://linkedin.com/in/hanzlaahmadcheema",
      badges: ["MERN Stack", "Internship"],
      location: "Lahore, Pakistan",
      title: "MERN Stack Developer Intern",
      start: "Jul 2026",
      end: "Sep 2026",
      description:
        "Contributed to full-stack engineering of a Learning Management System (LMS) platform using MongoDB, Express.js, React.js, and Node.js. Built course management, quiz assessment modules, and role-based access control with secure RESTful APIs.",
    },
    {
      company: "DevelopersHub Corporation©",
      href: "https://linkedin.com/in/hanzlaahmadcheema",
      badges: ["Contract"],
      location: "Remote",
      title: "Software Engineering Intern",
      start: "Mar 2025",
      end: "May 2025",
      description:
        "Collaborated on agile feature delivery, code reviews, and Git branching workflows. Optimized REST API endpoints and authored comprehensive integration test suites.",
    },
  ],

  education: [
    {
      degree: "Bachelor of Science in Computer Science (BSCS)",
      institution: "Riphah International University",
      location: "Lahore, Pakistan",
      start: "Feb 2024",
      end: "Feb 2028",
      coursework: [
        "Data Structures & Algorithms",
        "Operating Systems",
        "Database Systems",
        "Computer Networks",
        "Software Engineering",
        "Object-Oriented Programming",
        "Theory of Automata",
      ],
    },
  ],

  certifications: [
    {
      issuer: "Google Cloud Skills Boost",
      name: "Responsible AI: Applying AI Principles with Google Cloud",
      date: "Oct 2026",
    },
    {
      issuer: "Google Cloud Skills Boost",
      name: "Introduction to Large Language Models",
      date: "Oct 2026",
    },
    {
      issuer: "Google Cloud Skills Boost",
      name: "Introduction to Generative AI",
      date: "Oct 2026",
    },
    {
      issuer: "Google Cloud Skills Boost",
      name: "Build Agents with Agent Development Kit (ADK)",
      date: "2026",
    },
    {
      issuer: "Google Cloud Skills Boost",
      name: "Introduction to AI Agents",
      date: "2026",
    },
    {
      issuer: "Cisco Networking Academy",
      name: "Python Essentials 1",
      date: "Oct 2026",
    },
    {
      issuer: "Cisco Networking Academy",
      name: "Python Essentials 2",
      date: "Nov 2026",
    },
    {
      issuer: "Cisco Networking Academy",
      name: "Linux Unhatched",
      date: "Oct 2026",
    },
    {
      issuer: "Cisco Networking Academy",
      name: "Introduction to Cybersecurity",
      date: "Oct 2026",
    },
    {
      issuer: "Cisco Networking Academy",
      name: "Networking Basics",
      date: "Oct 2026",
    },
    {
      issuer: "Cisco Networking Academy",
      name: "Computer Hardware Basics",
      date: "Oct 2026",
    },
    {
      issuer: "Cisco Networking Academy",
      name: "Operating Systems Basics",
      date: "May 2026",
    },
    {
      issuer: "Cisco Networking Academy",
      name: "JavaScript Essentials 1 & 2",
      date: "Nov 2026",
    },
    {
      issuer: "Cisco Networking Academy",
      name: "C++ Essentials 2",
      date: "May 2025",
    },
    {
      issuer: "Cisco Networking Academy",
      name: "Introduction to IoT",
      date: "2024",
    },
    {
      issuer: "HP LIFE",
      name: "Social Media Marketing",
      date: "Oct 2026",
    },
    {
      issuer: "fondi Inc",
      name: "CEFR B2 Independent English Proficiency Certification",
      date: "Sep 2024",
    },
  ],

  // 100% PUBLIC Featured Systems & Open-Source Projects Only
  projects: [
    {
      title: "WA-Agent — Deterministic WhatsApp Control Plane",
      category: "flagship",
      href: "https://github.com/hanzlaahmadcheema/WA-Agent",
      dates: "2026",
      active: true,
      description:
        "Headless background terminal supervisor and deterministic remote control plane operating over WhatsApp with SQLite persistence and automated process recovery.",
      technologies: ["TypeScript", "Node.js", "WhatsApp Web", "SQLite WAL", "Linux CLI", "Bash"],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/hanzlaahmadcheema/WA-Agent",
          icon: "github",
        },
      ],
      proofPoints: ["Deterministic command routing", "SQLite WAL persistence", "Supervised CLI jobs"],
      architecture: {
        summary:
          "Bridges authenticated WhatsApp Web sessions to a supervised Node.js terminal runner with strict input sandboxing, command whitelisting, and stateful WAL SQLite logging.",
        tradeoffs:
          "SQLite WAL keeps persistence local to the service; transactions and process supervision support restart recovery.",
        stackChoice:
          "TypeScript on Node.js ensures type safety across terminal process spawns and incoming payload deserialization.",
      },
    },
    {
      title: "Franchise Expense Management System",
      category: "flagship",
      href: "https://github.com/hanzlaahmadcheema/franchise-expense-system",
      dates: "2026",
      active: true,
      description:
        "Firestore-backed franchise operations system replacing monthly workbook workflows with daily records, expense tracking, reports, and exportable backups.",
      technologies: ["Vite", "React", "TypeScript", "Firebase Auth", "Cloud Firestore", "Tailwind CSS"],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/hanzlaahmadcheema/franchise-expense-system",
          icon: "github",
        },
      ],
      proofPoints: ["Workbook import workflow", "Role-aware daily records", "Reports and exportable backups"],
      architecture: {
        summary:
          "Firestore-backed franchise ledger for daily activity, expenses, commissions, cash balances, reports, and backup exports.",
        tradeoffs:
          "Preserved the existing monthly workbook workflow while adding role-based access, daily records, and an import-and-review path.",
        stackChoice:
          "React and Vite provide the operator interface; Firebase Authentication and Cloud Firestore provide authorized access and shared persistence.",
      },
    },
    {
      title: "ReqForge — AI Requirements Engineering Platform",
      category: "flagship",
      href: "https://ha-reqforge.vercel.app",
      dates: "2026",
      active: true,
      description:
        "Repository-listed AI requirements engineering platform. The public README does not currently document enough implementation detail to verify architecture or outcomes.",
      technologies: ["Next.js", "TypeScript", "Gemini API", "Tailwind CSS", "Vercel"],
      links: [
        {
          type: "Live App",
          href: "https://ha-reqforge.vercel.app",
          icon: "globe",
        },
        {
          type: "Source Code",
          href: "https://github.com/hanzlaahmadcheema/ReqForge",
          icon: "github",
        },
      ],
      proofPoints: ["AI requirements engineering platform", "Repository README provides limited implementation detail"],
      architecture: {
        summary:
          "The public repository describes an AI requirements engineering platform. Its README does not provide enough implementation detail to verify the internal pipeline or production behavior.",
        tradeoffs:
          "Available evidence is limited to the public repository description; implementation tradeoffs need project-owner confirmation.",
        stackChoice:
          "The public repository does not establish a specific server/client boundary or model-call architecture.",
      },
    },
    {
      title: "Pepsi Stock Balance — Distribution Route Portal",
      category: "flagship",
      href: "https://github.com/hanzlaahmadcheema/pepsi-stock-balance",
      dates: "2026",
      active: true,
      description:
        "Route inventory portal built with Next.js and Prisma to reconcile vehicle stock movements and returns against warehouse dispatch records.",
      technologies: ["Next.js", "TypeScript", "Prisma ORM", "SQLite", "PostgreSQL", "Tailwind CSS"],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/hanzlaahmadcheema/pepsi-stock-balance",
          icon: "github",
        },
      ],
      proofPoints: ["Route dispatch and return tracking", "SQLite and PostgreSQL support", "Inventory variance reporting"],
      architecture: {
        summary:
          "The project README describes route stock balancing, delivery movements, returns, and inventory variance reporting.",
        tradeoffs:
          "The project documents SQLite and PostgreSQL support. The deployment and synchronization model is not specified in the available README.",
        stackChoice:
          "Prisma is used with SQLite and PostgreSQL; further stack rationale is not documented in the available README.",
      },
    },
    {
      title: "github-repo-agent-skill — Agentic Verification Engine",
      category: "ai",
      href: "https://github.com/hanzlaahmadcheema/github-repo-agent-skill",
      dates: "2026",
      active: true,
      description:
        "Cross-agent operational skill following modern agentic engineering standards for auditing, improving, releasing, and verifying GitHub repositories with strict approval gates.",
      technologies: ["Python", "AI Agents", "GitHub REST API", "Automation", "CI/CD"],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/hanzlaahmadcheema/github-repo-agent-skill",
          icon: "github",
        },
      ],
      proofPoints: ["Repository verification workflow", "Human approval gates", "Release automation"],
      architecture: {
        summary:
          "Implements evidence-based audit trees, issue parsing, and automated metadata reconciliation for repository verification workflows.",
        tradeoffs:
          "Enforced human-in-the-loop approval gates before commit dispatches to prevent unintended mutations.",
        stackChoice:
          "Python types make tool inputs and outputs explicit across the verification workflow.",
      },
    },
    {
      title: "whatsapp-widget-daemon — Headless WebSocket IPC",
      category: "daemon",
      href: "https://github.com/hanzlaahmadcheema/whatsapp-widget-daemon",
      dates: "2025",
      active: true,
      description:
        "Ultra-lightweight headless daemon connecting to WhatsApp WebSockets without Chromium/Puppeteer, broadcasting real-time unread states over Unix Domain Socket IPC for Linux desktop status bars.",
      technologies: ["TypeScript", "Node.js", "Baileys", "Unix Domain Sockets", "Waybar / Linux"],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/hanzlaahmadcheema/whatsapp-widget-daemon",
          icon: "github",
        },
      ],
      proofPoints: ["Headless WebSocket client", "Unix domain socket IPC", "Desktop status integrations"],
      architecture: {
        summary:
          "Direct WebSocket client maintaining end-to-end encryption without headless browsers, exposing a fast JSON Unix socket polled by Waybar and QuickShell desktop widgets.",
        tradeoffs:
          "Direct protocol implementation requires strict session re-authentication handling but uses 95% less RAM than Puppeteer.",
        stackChoice:
          "Node.js with Baileys provides reliable binary protocol parsing with minimal CPU usage.",
      },
    },
    {
      title: "whatsapp-contact-exporter — Standalone Cross-Platform CLI",
      category: "daemon",
      href: "https://github.com/hanzlaahmadcheema/whatsapp-contact-exporter",
      dates: "2025",
      active: true,
      description:
        "Production CLI utility and standalone single-binary application to export unsaved contacts from group chats to structured CSV and VCF formats, packaged with automated GitHub Actions CI/CD.",
      technologies: ["TypeScript", "Node.js", "Vitest", "GitHub Actions", "Packaging CLI"],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/hanzlaahmadcheema/whatsapp-contact-exporter",
          icon: "github",
        },
      ],
      proofPoints: ["Linux, macOS, and Windows binaries", "CSV and VCF export", "Automated packaging workflow"],
      architecture: {
        summary:
          "Parses raw session sync dumps, validates E.164 phone numbers, de-duplicates records, and compiles single-file executables via automated multi-architecture CI/CD pipelines.",
        tradeoffs:
          "Standalone builds reduce runtime setup requirements for end users; the repository does not publish artifact-size measurements.",
        stackChoice:
          "Vitest covers contact parsing and deduplication behavior.",
      },
    },
    {
      title: "Twitter/X Context-Aware AI Auto-Reply Extension",
      category: "ai",
      href: "https://github.com/hanzlaahmadcheema/X-Twitter-Auto-Reply-10x-Extension",
      dates: "2025",
      active: true,
      description:
        "Manifest V3 Chrome Extension parsing tweet threads, sentiment, and user context to synthesize relevant, high-signal engineering replies via LLM.",
      technologies: ["JavaScript", "Chrome Extensions API (MV3)", "Prompt Engineering", "DOM Parser"],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/hanzlaahmadcheema/X-Twitter-Auto-Reply-10x-Extension",
          icon: "github",
        },
      ],
      proofPoints: ["Manifest V3 extension", "Context-aware reply suggestions", "Content-script automation"],
      architecture: {
        summary:
          "Injects non-invasive overlay buttons into Twitter's DOM, extracts tweet ancestry, and streams contextual reply candidates directly into the composer.",
        tradeoffs:
          "Used client-side DOM parsing to bypass rate-limited public APIs while maintaining user authorization.",
        stackChoice:
          "A vanilla JavaScript content script adds the reply controls to the page; no page-performance measurements are published.",
      },
    },
    {
      title: "KernalX — Operating System Architecture Simulator",
      category: "daemon",
      href: "https://github.com/hanzlaahmadcheema/KernalX",
      dates: "2025",
      active: true,
      description:
        "Comprehensive desktop OS simulator featuring visual CPU scheduling algorithms (Round Robin, Priority, FCFS), LRU page replacement, semaphore synchronization, and real host hardware telemetry via OSHI.",
      technologies: ["Java", "JavaFX", "OSHI Hardware Monitor", "Multithreading", "Algorithms"],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/hanzlaahmadcheema/KernalX",
          icon: "github",
        },
      ],
      proofPoints: ["Host monitoring with OSHI", "CPU scheduling and paging simulations", "Memory visualization"],
      architecture: {
        summary:
          "Simulates kernel-level process management with discrete event timing, memory frame allocation tables, and visual concurrency synchronization graphs.",
        tradeoffs:
          "JavaFX provides a desktop interface for the scheduling, paging, and synchronization simulations.",
        stackChoice:
          "Java thread primitives accurately demonstrate race conditions and semaphore locking mechanisms.",
      },
    },
    {
      title: "BatteryMoniter — System Tray Hardware Watcher",
      category: "daemon",
      href: "https://github.com/hanzlaahmadcheema/BatteryMoniter",
      dates: "2025",
      active: true,
      description:
        "Lightweight system tray utility built with Python and PySide6, featuring real-time battery charge monitoring, audio alerts for overcharge protection, and native notifications.",
      technologies: ["Python", "PySide6", "Qt", "Desktop Application", "Windows/Linux"],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/hanzlaahmadcheema/BatteryMoniter",
          icon: "github",
        },
      ],
      proofPoints: ["System tray controls", "Battery alerts", "Power telemetry"],
      architecture: {
        summary:
          "Background event loop reading ACPI power states and battery percentages, executing configurable alert thresholds to prevent battery degradation.",
        tradeoffs:
          "Qt event handling drives the tray interface and notification behavior; CPU-use measurements are not published.",
        stackChoice:
          "PySide6 provides native desktop system tray styling and responsive alert sound integration.",
      },
    },
    {
      title: "florariuM — Procedural 3D Botanical Atlas",
      category: "flagship",
      href: "https://hanzlaahmadcheema.github.io/florariuM",
      dates: "2026",
      active: true,
      description:
        "Single-file procedural 3D botanical atlas: 87 representative flower models, with bouquet building, growth, dedications, a shared garden, and atmosphere controls — no build step and no external dependencies.",
      technologies: ["WebGL", "JavaScript", "HTML", "CSS"],
      links: [
        {
          type: "Live App",
          href: "https://hanzlaahmadcheema.github.io/florariuM",
          icon: "globe",
        },
        {
          type: "Source Code",
          href: "https://github.com/hanzlaahmadcheema/florariuM",
          icon: "github",
        },
      ],
      proofPoints: ["87 procedural flower models", "Zero-dependency single file", "Gift links and shared gardens"],
      architecture: {
        summary:
          "One self-contained index.html rendering 87 procedural flower models in WebGL with a Canvas fallback; bouquet, growth, dedication, and garden state is serialized into shareable URL fragments, and local gardens persist in browser storage.",
        tradeoffs:
          "Procedural models are approximations, not certified botanical replicas; gift and garden links are not encrypted, so they carry no sensitive information.",
        stackChoice:
          "Raw WebGL with no libraries or build step keeps the whole atlas in a single file that runs anywhere, including GitHub Pages.",
      },
    },
  ],
};
