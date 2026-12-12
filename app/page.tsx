import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  heroCopy,
  audienceStrip,
  surfacesSection,
  statsStrip,
  howItWorksCopy,
  pricingCopy,
  ctaCopy,
  footerCopy,
} from "@/app/_data/landing";
import {
  ArrowRight,
  Bot,
  Check,
  FileText,
  LayoutGrid,
  Kanban,
  Sparkles,
  Users,
  Database,
  CheckCircle2,
  Shield,
  Layers,
  Rocket,
  Briefcase,
  UserCheck,
  Building2,
  Workflow,
  Wand2,
  MessageSquareText,
  RefreshCw,
  MapPin,
} from "lucide-react";
import { PricingTable } from "@clerk/nextjs";

const PRICING_TAB =
  "rounded-full px-5 py-1.5 data-active:bg-primary data-active:text-primary-foreground dark:data-active:bg-primary dark:data-active:text-primary-foreground";


export default function Home() {
  const audienceIcons = [Users, Rocket, UserCheck, Building2, Briefcase];
  const stepIcons = [MessageSquareText, Wand2, RefreshCw];

  return (
    <div className="flex flex-col">
      {/* ─── Hero Section ──────────────────────────────────────────────────────── */}
      <section className="topo-bg relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-xs font-medium tracking-wide text-primary shadow-[0_0_16px_oklch(0.74_0.16_55_/_0.18)] backdrop-blur-xs">
              <span className="inline-block size-1.5 rotate-45 bg-primary shadow-[0_0_8px_var(--color-primary)]" />
              <span>{heroCopy.eyebrow}</span>
            </div>

            {/* Headline */}
            <h1 className="mt-8 max-w-4xl text-balance text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
              {heroCopy.headline.prefix}{" "}
              <span className="text-primary">{heroCopy.headline.highlight}</span>{" "}
              {heroCopy.headline.suffix}
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-2xl text-balance text-base text-muted-foreground sm:text-lg md:text-xl">
              {heroCopy.subtitle}
            </p>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-11 px-7 text-sm font-semibold shadow-lg shadow-primary/20 transition-all hover:shadow-primary/30"
              >
                <Link href={heroCopy.buttons.primary.href}>
                  {heroCopy.buttons.primary.label}
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-11 border-white/10 px-7 text-sm font-medium hover:bg-white/5"
              >
                <Link href={heroCopy.buttons.secondary.href}>
                  {heroCopy.buttons.secondary.label}
                </Link>
              </Button>
            </div>

            {/* Hero Video with Survey Frame & Scroll Tilt */}
            <div className="mt-14 w-full max-w-5xl p-2 sm:mt-18 sm:p-4">
              <div className="survey-frame scroll-tilt">
                <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-card/80 shadow-2xl backdrop-blur-md">
                  {/* Mock Window Bar */}
                  <div className="flex h-10 items-center justify-between border-b border-white/10 bg-muted/40 px-4">
                    <div className="flex items-center gap-2">
                      <div className="size-3 rounded-full bg-red-500/80" />
                      <div className="size-3 rounded-full bg-yellow-500/80" />
                      <div className="size-3 rounded-full bg-green-500/80" />
                      <span className="ml-2 font-mono text-xs text-muted-foreground">
                        {heroCopy.mockWindow.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-xs text-primary">
                      <span className="inline-block size-1.5 rounded-full bg-primary animate-pulse" />
                      <span className="hidden sm:inline">{heroCopy.mockWindow.status}</span>
                    </div>
                  </div>

                  {/* Video */}
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster="/videos/hero-poster.jpg"
                    className="w-full h-auto object-cover"
                  >
                    <source src="/videos/hero.webm" type="video/webm" />
                    <source src="/videos/hero.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Who It's For Strip ─────────────────────────────────────────────────── */}
      <section className="border-y border-white/6 bg-muted/20 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-widest uppercase text-primary shrink-0">
              <span className="size-1.5 rotate-45 bg-primary" />
              <span>{audienceStrip.eyebrow}</span>
            </div>

            <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {audienceStrip.audiences.map((aud, idx) => {
                const IconComponent = audienceIcons[idx % audienceIcons.length];
                return (
                  <div
                    key={aud.title}
                    className="group flex flex-col justify-between rounded-xl border border-white/6 bg-card/40 p-4 transition-all hover:border-primary/40 hover:bg-card/80"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex size-7 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
                          <IconComponent className="size-3.5" />
                        </div>
                        <span className="font-mono text-[10px] text-primary/80 uppercase">
                          {aud.badge}
                        </span>
                      </div>
                      <h4 className="mt-3 text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                        {aud.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground line-clamp-2">
                        {aud.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Features Section: Unified Surfaces ─────────────────────────────────── */}
      <section id="product" className="relative scroll-mt-20 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider uppercase text-primary">
              <span className="size-1.5 rotate-45 bg-primary" />
              <span>{surfacesSection.eyebrow}</span>
            </div>
            <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              {surfacesSection.heading}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-balance text-muted-foreground">
              {surfacesSection.subtitle}
            </p>
          </div>

          {/* 3 Alternating Surfaces Rows */}
          <div className="mt-20 space-y-24 sm:space-y-32">
            {/* SURFACE 01: Canvas (Text Left, Mock Right) */}
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Text Side */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="inline-flex w-fit items-center gap-2 font-mono text-xs font-semibold tracking-wider text-primary">
                  <div className="flex size-8 items-center justify-center rounded-lg border border-primary/30 bg-primary/10">
                    <LayoutGrid className="size-4" />
                  </div>
                  <span>{surfacesSection.surfaces[0].tag}</span>
                </div>
                <h3 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl text-foreground">
                  {surfacesSection.surfaces[0].title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {surfacesSection.surfaces[0].description}
                </p>

                <ul className="mt-6 space-y-3.5">
                  {surfacesSection.surfaces[0].bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-foreground/90">
                      <div className="mt-1 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <Check className="size-2.5 stroke-[3]" />
                      </div>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mock Side: Flowchart Canvas */}
              <div className="lg:col-span-7">
                <div className="survey-frame">
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-card/70 p-6 shadow-2xl backdrop-blur-md">
                    {/* Canvas Controls Header */}
                    <div className="flex items-center justify-between border-b border-white/6 pb-4">
                      <div className="flex items-center gap-2">
                        <div className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="font-mono text-xs text-muted-foreground">
                          {"Spatial Canvas // System Architecture"}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-muted/40 px-2 py-1 font-mono text-[11px] text-muted-foreground">
                        <Wand2 className="size-3 text-primary" />
                        <span>Agent Active</span>
                      </div>
                    </div>

                    {/* Canvas Flowchart Mock Board */}
                    <div className="relative mt-6 min-h-[340px] rounded-xl border border-white/6 bg-background/60 p-6 [background-image:radial-gradient(oklch(1_0_0/0.08)_1px,transparent_1px)] [background-size:16px_16px]">
                      {/* Flowchart Diagram Nodes */}
                      <div className="flex flex-col items-center gap-4">
                        {/* Node 1: Edge Router */}
                        <div className="relative flex items-center gap-3 rounded-lg border border-amber-500/40 bg-card/90 px-4 py-2.5 shadow-md">
                          <Shield className="size-4 text-primary shrink-0" />
                          <div>
                            <div className="font-mono text-xs font-semibold text-foreground">API Gateway &amp; Edge Router</div>
                            <div className="text-[10px] text-muted-foreground">TLS Termination &bull; Rate Limiting</div>
                          </div>
                        </div>

                        {/* Connector 1 */}
                        <div className="flex h-6 flex-col items-center justify-center">
                          <div className="h-full w-px bg-primary/60" />
                          <div className="size-1 rotate-45 bg-primary" />
                        </div>

                        {/* Node Split: Auth & Core Services */}
                        <div className="grid w-full grid-cols-2 gap-4">
                          <div className="rounded-lg border border-white/10 bg-card/90 p-3 shadow-md">
                            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-foreground">
                              <Workflow className="size-3.5 text-blue-400" />
                              <span>Auth Service</span>
                            </div>
                            <p className="mt-1 text-[10px] text-muted-foreground">Clerk OAuth &bull; JWT Validation</p>
                          </div>

                          <div className="rounded-lg border border-primary/40 bg-primary/10 p-3 shadow-md relative">
                            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-primary">
                              <Layers className="size-3.5 text-primary" />
                              <span>Workspace Engine</span>
                            </div>
                            <p className="mt-1 text-[10px] text-muted-foreground">Yjs CRDT &bull; Block State Sync</p>
                            {/* Live Badge */}
                            <span className="absolute -top-2 -right-2 rounded-full bg-primary px-1.5 py-0.2 font-mono text-[9px] font-bold text-primary-foreground">
                              Agent Node
                            </span>
                          </div>
                        </div>

                        {/* Connector 2 */}
                        <div className="flex h-6 flex-col items-center justify-center">
                          <div className="h-full w-px bg-primary/60" />
                          <div className="size-1 rotate-45 bg-primary" />
                        </div>

                        {/* Node 3: Storage */}
                        <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-card/90 px-4 py-2.5 shadow-md">
                          <Database className="size-4 text-emerald-400 shrink-0" />
                          <div>
                            <div className="font-mono text-xs font-semibold text-foreground">Postgres &amp; Vector Store</div>
                            <div className="text-[10px] text-muted-foreground">Prisma 7 &bull; Realtime Replication</div>
                          </div>
                        </div>
                      </div>

                      {/* Live Agent Cursor Tag */}
                      <div className="absolute right-4 bottom-4 flex items-center gap-2 rounded-full border border-primary/40 bg-card/90 px-3 py-1 text-xs shadow-lg backdrop-blur-sm">
                        <span className="size-2 rounded-full bg-primary animate-ping" />
                        <span className="font-mono text-[11px] text-primary">
                          Agent: &quot;Auto-layout verified 4 services&quot;
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SURFACE 02: Docs (Mock Left, Text Right) */}
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Mock Side: Block Editor Doc (Mobile: Order 2, Desktop: Order 1) */}
              <div className="order-2 lg:order-1 lg:col-span-7">
                <div className="survey-frame">
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-card/70 p-6 shadow-2xl backdrop-blur-md">
                    {/* Doc Header */}
                    <div className="flex items-center justify-between border-b border-white/6 pb-4">
                      <div className="flex items-center gap-2">
                        <FileText className="size-4 text-primary" />
                        <span className="font-mono text-xs text-muted-foreground">
                          docs / spec-workspace-sync.md
                        </span>
                      </div>
                      <div className="font-mono text-[11px] text-muted-foreground">
                        CRDT Block Editor
                      </div>
                    </div>

                    {/* Document Content View */}
                    <div className="mt-6 rounded-xl border border-white/6 bg-background/60 p-6 space-y-4">
                      <div className="border-b border-white/6 pb-3">
                        <h4 className="text-lg font-bold text-foreground">
                          § 3.1 Realtime Synchronization Spec
                        </h4>
                        <div className="mt-1 flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                          <span>Status: In Review</span>
                          <span>&bull;</span>
                          <span className="text-primary">Agent Co-authored</span>
                        </div>
                      </div>

                      <p className="text-xs leading-relaxed text-muted-foreground">
                        The Outpost workspace pairs an infinite spatial canvas directly with our BlockNote-driven document engine. Visual nodes created on the canvas automatically seed structured sections in the spec.
                      </p>

                      {/* Code Block Snippet */}
                      <div className="rounded-lg border border-white/6 bg-muted/40 p-3 font-mono text-[11px] text-foreground/90">
                        <div className="flex items-center justify-between text-muted-foreground text-[10px] pb-1 border-b border-white/6 mb-2">
                          <span>typescript</span>
                          <span>prisma.schema.ts</span>
                        </div>
                        <code>
                          <span className="text-primary">interface</span> WorkspaceSync &#123;<br />
                          &nbsp;&nbsp;docId: <span className="text-blue-400">string</span>;<br />
                          &nbsp;&nbsp;yjsState: <span className="text-blue-400">Uint8Array</span>;<br />
                          &nbsp;&nbsp;collaborators: <span className="text-amber-400">UserPresence[]</span>;<br />
                          &#125;
                        </code>
                      </div>

                      {/* Agent Command Bubble */}
                      <div className="flex items-center gap-3 rounded-lg border border-primary/30 bg-primary/10 p-3">
                        <Bot className="size-4 text-primary shrink-0" />
                        <div className="text-xs text-foreground/90">
                          <span className="font-semibold text-primary">Agent Command:</span> &quot;Rewrote paragraph 2 to detail edge failover protocols.&quot;
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Text Side (Mobile: Order 1, Desktop: Order 2) */}
              <div className="order-1 lg:order-2 lg:col-span-5 flex flex-col">
                <div className="inline-flex w-fit items-center gap-2 font-mono text-xs font-semibold tracking-wider text-primary">
                  <div className="flex size-8 items-center justify-center rounded-lg border border-primary/30 bg-primary/10">
                    <FileText className="size-4" />
                  </div>
                  <span>{surfacesSection.surfaces[1].tag}</span>
                </div>
                <h3 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl text-foreground">
                  {surfacesSection.surfaces[1].title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {surfacesSection.surfaces[1].description}
                </p>

                <ul className="mt-6 space-y-3.5">
                  {surfacesSection.surfaces[1].bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-foreground/90">
                      <div className="mt-1 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <Check className="size-2.5 stroke-[3]" />
                      </div>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* SURFACE 03: Team board (Text Left, Mock Right) */}
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Text Side */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="inline-flex w-fit items-center gap-2 font-mono text-xs font-semibold tracking-wider text-primary">
                  <div className="flex size-8 items-center justify-center rounded-lg border border-primary/30 bg-primary/10">
                    <Kanban className="size-4" />
                  </div>
                  <span>{surfacesSection.surfaces[2].tag}</span>
                </div>
                <h3 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl text-foreground">
                  {surfacesSection.surfaces[2].title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {surfacesSection.surfaces[2].description}
                </p>

                <ul className="mt-6 space-y-3.5">
                  {surfacesSection.surfaces[2].bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-foreground/90">
                      <div className="mt-1 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <Check className="size-2.5 stroke-[3]" />
                      </div>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mock Side: Kanban Board */}
              <div className="lg:col-span-7">
                <div className="survey-frame">
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-card/70 p-6 shadow-2xl backdrop-blur-md">
                    {/* Board Header */}
                    <div className="flex items-center justify-between border-b border-white/6 pb-4">
                      <div className="flex items-center gap-3">
                        <Kanban className="size-4 text-primary" />
                        <span className="font-mono text-xs text-foreground font-semibold">
                          {"Acme Corp // Team Workspaces"}
                        </span>
                      </div>
                      {/* Live Teammates Avatar Stack */}
                      <div className="flex items-center -space-x-1.5 font-mono text-[10px]">
                        <div className="flex size-6 items-center justify-center rounded-full bg-amber-500/80 font-bold text-background border border-card">
                          JD
                        </div>
                        <div className="flex size-6 items-center justify-center rounded-full bg-blue-500/80 font-bold text-background border border-card">
                          AK
                        </div>
                        <div className="flex size-6 items-center justify-center rounded-full bg-emerald-500/80 font-bold text-background border border-card">
                          ST
                        </div>
                        <div className="flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold border border-card">
                          <Bot className="size-3" />
                        </div>
                      </div>
                    </div>

                    {/* Kanban Columns */}
                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {/* Column 1: Planning */}
                      <div className="rounded-xl border border-white/6 bg-background/50 p-3">
                        <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground pb-2">
                          <span className="font-semibold text-foreground">PLANNING</span>
                          <span>1</span>
                        </div>
                        <div className="space-y-2.5">
                          <div className="rounded-lg border border-white/8 bg-card/80 p-3 shadow-xs">
                            <div className="text-xs font-semibold text-foreground">
                              OAuth 2.1 Refresh
                            </div>
                            <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-muted-foreground">
                              <span className="rounded bg-muted px-1.5 py-0.5">Security</span>
                              <span>P1</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Column 2: In Progress (With Live Cursors) */}
                      <div className="rounded-xl border border-primary/30 bg-background/50 p-3 relative">
                        <div className="flex items-center justify-between text-[11px] font-mono text-primary pb-2">
                          <span className="font-semibold">IN PROGRESS</span>
                          <span>2</span>
                        </div>
                        <div className="space-y-2.5">
                          {/* Card 1 with Cursor */}
                          <div className="rounded-lg border border-white/8 bg-card/80 p-3 shadow-xs relative">
                            <div className="text-xs font-semibold text-foreground">
                              Realtime Yjs Engine
                            </div>
                            <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-muted-foreground">
                              <span className="rounded bg-primary/20 text-primary px-1.5 py-0.5">Core</span>
                              <span>P0</span>
                            </div>
                            {/* Live Cursor Marker */}
                            <div className="absolute -bottom-2 right-2 flex items-center gap-1 rounded-full bg-blue-500 px-2 py-0.5 font-mono text-[9px] text-white shadow-md">
                              <span className="size-1.5 rounded-full bg-white animate-pulse" />
                              <span>Alex</span>
                            </div>
                          </div>

                          {/* Card 2 with Agent Cursor */}
                          <div className="rounded-lg border border-primary/40 bg-card/80 p-3 shadow-xs relative">
                            <div className="text-xs font-semibold text-foreground">
                              Agent Topology Sync
                            </div>
                            <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-muted-foreground">
                              <span className="rounded bg-amber-500/20 text-amber-400 px-1.5 py-0.5">AI</span>
                              <span>Active</span>
                            </div>
                            {/* Live Agent Cursor Marker */}
                            <div className="absolute -top-2 right-2 flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 font-mono text-[9px] text-primary-foreground shadow-md">
                              <Bot className="size-2.5" />
                              <span>Agent</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Column 3: Done */}
                      <div className="rounded-xl border border-white/6 bg-background/50 p-3">
                        <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground pb-2">
                          <span className="font-semibold text-foreground">DONE</span>
                          <span>2</span>
                        </div>
                        <div className="space-y-2.5">
                          <div className="rounded-lg border border-white/8 bg-card/80 p-3 shadow-xs opacity-75">
                            <div className="flex items-center justify-between text-xs font-semibold text-foreground">
                              <span>Prisma 7 Setup</span>
                              <CheckCircle2 className="size-3 text-emerald-400" />
                            </div>
                            <div className="mt-2 font-mono text-[10px] text-muted-foreground">
                              Shipped
                            </div>
                          </div>
                          <div className="rounded-lg border border-white/8 bg-card/80 p-3 shadow-xs opacity-75">
                            <div className="flex items-center justify-between text-xs font-semibold text-foreground">
                              <span>Clerk Org Switcher</span>
                              <CheckCircle2 className="size-3 text-emerald-400" />
                            </div>
                            <div className="mt-2 font-mono text-[10px] text-muted-foreground">
                              Shipped
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Feature Pillars Strip ──────────────────────────────────────────────── */}
      <section className="border-y border-white/6 bg-muted/20 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 text-center sm:grid-cols-4 md:gap-8">
            {statsStrip.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1.5">
                <span className="font-mono text-xl font-bold text-foreground sm:text-2xl">
                  {stat.value}
                </span>
                <span className="text-xs text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How It Works: Waypoints on a Route ─────────────────────────────────── */}
      <section id="how-it-works" className="relative scroll-mt-20 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider uppercase text-primary">
              <span className="size-1.5 rotate-45 bg-primary" />
              <span>{howItWorksCopy.eyebrow}</span>
            </div>
            <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              {howItWorksCopy.heading}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-balance text-muted-foreground">
              {howItWorksCopy.subtitle}
            </p>
          </div>

          {/* Waypoints Route Grid with Connecting Path */}
          <div className="relative mt-20">
            {/* Desktop Connecting Waypoint Trail Line */}
            <div className="hidden lg:block absolute top-6 left-[16%] right-[16%] h-0.5 border-t-2 border-dashed border-primary/30 z-0" />

            <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
              {howItWorksCopy.steps.map((item, idx) => {
                const StepIcon = stepIcons[idx % stepIcons.length];
                return (
                  <div key={item.step} className="group relative flex flex-col items-center">
                    {/* Waypoint Station Beacon (Center marker along route) */}
                    <div className="flex flex-col items-center">
                      <div className="relative flex size-12 items-center justify-center rounded-full border border-primary/40 bg-card/90 shadow-[0_0_20px_oklch(0.74_0.16_55_/_0.2)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                        <span className="absolute inset-1 rounded-full border border-primary/20" />
                        <span className="size-3.5 rounded-full bg-primary animate-pulse" />
                      </div>
                      <div className="mt-3 flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-widest text-primary">
                        <MapPin className="size-3" />
                        <span>{item.waypoint}</span>
                      </div>
                    </div>

                    {/* Waypoint Card */}
                    <div className="mt-6 w-full flex-1 rounded-2xl border border-white/8 bg-card/50 p-6 sm:p-8 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:bg-card/80 hover:shadow-xl hover:shadow-primary/5">
                      <div className="flex items-center justify-between border-b border-white/6 pb-4">
                        <div className="flex size-10 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
                          <StepIcon className="size-5" />
                        </div>
                        <span className="font-mono text-[10px] text-muted-foreground tracking-wider">
                          {item.coordinate}
                        </span>
                      </div>

                      <h3 className="mt-5 text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>

                      <div className="mt-6 flex items-center gap-2 border-t border-white/6 pt-4 font-mono text-[10px] text-primary/80">
                        <span className="size-1.5 rounded-full bg-primary" />
                        <span>{`STATUS // ${item.status}`}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Pricing Section ─────────────────────────────────────────────────── */}
      <section id={pricingCopy.id} className="relative scroll-mt-20 border-t border-white/6 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center pb-12">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider uppercase text-primary">
              <span className="size-1.5 rotate-45 bg-primary" />
              <span>{pricingCopy.eyebrow}</span>
            </div>
            <h2 className="mt-4 text-balance text-center font-bold tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              {pricingCopy.title}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-balance text-center text-muted-foreground">
              {pricingCopy.subtitle}
            </p>
          </div>

          <Tabs defaultValue="user" className="mx-auto max-w-4xl items-center gap-10">
            <TabsList className="h-auto rounded-full border border-white/10 bg-white/5 p-1">
              <TabsTrigger value="user" className={PRICING_TAB}>Personal</TabsTrigger>
              <TabsTrigger value="organization" className={PRICING_TAB}>Team</TabsTrigger>
            </TabsList>
            <TabsContent value="user" className="w-full">
              <PricingTable for="user" />
            </TabsContent>
            <TabsContent value="organization" className="w-full">
              <PricingTable for="organization" />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* ─── Closing CTA on topo-bg with Mascot ─────────────────────────────────── */}
      <section className="topo-bg relative border-t border-white/6 py-20 sm:py-28 overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-card/60 p-8 sm:p-14 backdrop-blur-md shadow-2xl">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Text & Action */}
              <div className="lg:col-span-7 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 font-mono text-xs text-primary">
                  <Sparkles className="size-3.5" />
                  <span>{ctaCopy.eyebrow}</span>
                </div>

                <h2 className="mt-6 text-balance text-3xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
                  {ctaCopy.heading.prefix}{" "}
                  <span className="text-primary">{ctaCopy.heading.highlight}</span>{" "}
                  {ctaCopy.heading.suffix}
                </h2>

                <p className="mt-4 max-w-xl text-balance text-base text-muted-foreground sm:text-lg">
                  {ctaCopy.subtitle}
                </p>

                <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start justify-center">
                  <Button
                    asChild
                    size="lg"
                    className="h-11 px-8 text-sm font-semibold shadow-lg shadow-primary/20"
                  >
                    <Link href={ctaCopy.buttons.primary.href}>
                      {ctaCopy.buttons.primary.label}
                      <ArrowRight className="ml-2 size-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="h-11 border-white/10 px-8 text-sm hover:bg-white/5"
                  >
                    <Link href={ctaCopy.buttons.secondary.href}>
                      {ctaCopy.buttons.secondary.label}
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Mascot Showcase */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative group">
                  <div className="absolute -inset-6 rounded-full bg-primary/15 blur-2xl group-hover:bg-primary/25 transition-all pointer-events-none" />
                  <Image
                    src={ctaCopy.mascotSrc}
                    alt="Outpost Mascot"
                    width={320}
                    height={320}
                    className="relative z-10 w-44 sm:w-56 md:w-64 h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Footer ────────────────────────────────────────────────────────────── */}
      <footer className="border-t border-white/6 bg-card/30 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-3">
              <Image
                src="/brand/logo-navbar-dark.png"
                alt="Outpost"
                width={314}
                height={160}
                className="h-8 w-auto"
              />
              <span className="font-mono text-xs text-muted-foreground">
                {"//"} {footerCopy.tagline}
              </span>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
              <span className="inline-block size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{footerCopy.systemStatus}</span>
            </div>

            <div className="flex items-center gap-6 text-xs text-muted-foreground">
              {footerCopy.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/6 pt-8 sm:flex-row font-mono text-xs text-muted-foreground/80">
            <div>
              {footerCopy.credit}
            </div>
            <div className="text-muted-foreground/50">
              &copy; {new Date().getFullYear()} Outpost. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
