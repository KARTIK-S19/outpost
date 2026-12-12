export interface TargetAudience {
  title: string;
  badge: string;
  description: string;
}

export interface SurfaceBullet {
  text: string;
}

export interface SurfaceFeature {
  id: string;
  tag: string;
  title: string;
  description: string;
  bullets: string[];
  mockType: "flowchart" | "doc" | "kanban";
}

export interface HowItWorksWaypoint {
  step: string;
  waypoint: string;
  coordinate: string;
  title: string;
  description: string;
  status: string;
}

export interface PricingPlaceholder {
  badge: string;
  title: string;
  price: string;
  period: string;
  description: string;
  perks: string[];
  cta: {
    label: string;
    href: string;
  };
  note: string;
}

export const heroCopy = {
  eyebrow: "Early access",
  headline: {
    prefix: "An",
    highlight: "outpost",
    suffix: "for whatever you're building",
  },
  subtitle:
    "The collaborative canvas and live document workspace where AI agents write, diagram, and explore ideas with your team in realtime.",
  buttons: {
    primary: {
      label: "Start building free",
      href: "/sign-up",
    },
    secondary: {
      label: "See how it works",
      href: "#how-it-works",
    },
  },
  mockWindow: {
    title: "outpost://workspace/architecture-v1",
    status: "Agent Online",
  },
};

export const audienceStrip = {
  eyebrow: "Built for",
  audiences: [
    {
      title: "Product teams",
      badge: "Scale",
      description: "Map user journeys, write PRDs, and align cross-functional engineering.",
    },
    {
      title: "Founders",
      badge: "Speed",
      description: "From napkin sketch to full system architecture in one sitting.",
    },
    {
      title: "Solo builders",
      badge: "Superpower",
      description: "An AI agent that acts as your principal architect and tech writer.",
    },
    {
      title: "Agencies",
      badge: "Delivery",
      description: "Deliver living technical specs and interactive client walkthroughs.",
    },
    {
      title: "Consultants",
      badge: "Clarity",
      description: "Audit legacy stacks and generate transformation proposals.",
    },
  ],
};

export const surfacesSection = {
  eyebrow: "Surfaces",
  heading: "One agent, one workspace, your whole team",
  subtitle:
    "No more juggling disconnected whiteboards, markdown repositories, and project trackers. Outpost brings your visual thinking, technical writing, and organization management into one seamless environment.",
  surfaces: [
    {
      id: "canvas",
      tag: "SURFACE 01",
      title: "Canvas",
      description:
        "An infinite whiteboard where the agent draws flowcharts, ERDs, architecture diagrams and org charts shape by shape, and edits them in place when you ask.",
      bullets: [
        "Shape-by-shape agent generation for complex system architecture, database ERDs, and workflow charts.",
        "In-place agent editing: ask the agent to reroute connectors, add caching nodes, or reorganize topology.",
        "Infinite spatial canvas with zero lag, multi-select manipulation, and vector export.",
      ],
      mockType: "flowchart" as const,
    },
    {
      id: "docs",
      tag: "SURFACE 02",
      title: "Docs",
      description:
        "A block editor where the agent turns a diagram into a written spec, and rewrites or summarizes sections on command.",
      bullets: [
        "Turn visual architecture diagrams directly into exhaustive technical specifications in one click.",
        "Execute contextual agent commands to rewrite technical sections, expand edge cases, or summarize for executives.",
        "Rich block-based document editor powered by multiplayer CRDTs, markdown support, and code syntax highlighting.",
      ],
      mockType: "doc" as const,
    },
    {
      id: "team-board",
      tag: "SURFACE 03",
      title: "Team board",
      description:
        "A kanban board of every workspace in your org, with live cursors so teammates can jump in together.",
      bullets: [
        "Complete organizational birds-eye view tracking workspaces from Planning and In Progress to Review and Done.",
        "Live multiplayer presence and cursors indicating exactly where teammates and agents are actively working.",
        "One-click leap into any workspace canvas or document with centralized permission management.",
      ],
      mockType: "kanban" as const,
    },
  ],
};

export const statsStrip = [
  { value: "0ms", label: "CRDT Sync Latency" },
  { value: "3-in-1", label: "Canvas, Docs & Board" },
  { value: "AI Agent", label: "Live Visual Co-pilot" },
  { value: "100%", label: "Realtime Presence" },
];

export const howItWorksCopy = {
  eyebrow: "Route // How It Works",
  heading: "From idea to architecture in three waypoints",
  subtitle:
    "Follow the expedition route from raw prompt to living technical architecture. Seamlessly navigate from thought to spatial canvas to production spec.",
  steps: [
    {
      step: "01",
      waypoint: "WAYPOINT 01",
      coordinate: "45°18′N // INPUT",
      title: "Describe it",
      description:
        "Type your thoughts in plain language, drop rough notes into a doc, or ask for a system layout. The agent understands your tech stack and domain entities.",
      status: "DISPATCHED",
    },
    {
      step: "02",
      waypoint: "WAYPOINT 02",
      coordinate: "72°31′E // EXECUTE",
      title: "Watch the agent draw",
      description:
        "The agent immediately takes to the canvas—placing shapes, routing connectors, laying out ERDs, and rendering microservices shape by shape in real time.",
      status: "RENDERING",
    },
    {
      step: "03",
      waypoint: "WAYPOINT 03",
      coordinate: "12°04′S // REFINE",
      title: "Keep iterating together",
      description:
        "Reroute connectors, prompt in-place edits, and invite your team. Collaborate simultaneously on the spatial canvas and the technical specification.",
      status: "SYNCED",
    },
  ],
};

export const pricingCopy = {
  id: "pricing",
  eyebrow: "Pricing",
  title: "Simple, transparent pricing",
  heading: "Simple, transparent pricing",
  subtitle:
    "Outpost is currently in active early access. Explore every surface and capability completely free while we build in the open.",
  placeholder: {
    badge: "EARLY ACCESS // 100% FREE",
    title: "All features unlocked during public preview",
    price: "$0",
    period: "free in early access",
    description:
      "No artificial limits, no paywalls, and no credit card required. Build unlimited workspaces, generate infinite architectural diagrams with AI agents, and collaborate live with your entire team.",
    perks: [
      "Unlimited spatial canvas & block document workspaces",
      "Full AI agent visual drawing, ERDs & spec generation",
      "Realtime multiplayer presence & zero-lag CRDT sync",
      "Public cryptographic share tokens & org switcher",
      "Grandfathered founder pricing when paid tiers roll out",
    ],
    cta: {
      label: "Start building free",
      href: "/sign-up",
    },
    note: "Paid plans for dedicated compute & custom SLA will be announced ahead of launch.",
  },
};

export const ctaCopy = {
  eyebrow: "Stake your claim",
  heading: {
    prefix: "Stake your",
    highlight: "outpost",
    suffix: "today",
  },
  subtitle:
    "Stop losing mental momentum between disconnected whiteboards and docs. Bring your team, documents, and architecture together on one unified canvas.",
  mascotSrc: "/brand/mascot-dark.png",
  buttons: {
    primary: {
      label: "Start building free",
      href: "/sign-up",
    },
    secondary: {
      label: "See how it works",
      href: "#how-it-works",
    },
  },
};

export const footerCopy = {
  tagline: "An outpost for whatever you're building",
  credit: "Made by AURA",
  systemStatus: "All systems operational",
  links: [
    { label: "Product", href: "#product" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "Sign Up", href: "/sign-up" },
  ],
};
