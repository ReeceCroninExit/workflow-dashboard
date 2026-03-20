import {
  Target,
  Clock,
  Zap,
  Brain,
  TrendingUp,
  Users,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Rocket,
  Shield,
  BarChart3,
  Mail,
  Bot,
  Lightbulb,
  DollarSign,
  Gauge,
  Layers,
  Search,
  FileText,
  Phone,
  RefreshCw,
  ChevronRight,
  Database,
  Globe,
  Cpu,
  Wrench,
  MonitorSmartphone,
} from "lucide-react";

function WorkflowStep({
  label,
  sub,
  color,
  accent,
}: {
  label: string;
  sub: string;
  color: string;
  accent: string;
}) {
  return (
    <div className={`rounded-lg border ${color} px-3 py-2 text-xs flex-1 min-w-0`}>
      <p className={`font-semibold ${accent} leading-tight`}>{label}</p>
      <p className="text-muted-foreground mt-0.5 leading-tight">{sub}</p>
    </div>
  );
}

function MetricCard({
  label,
  today,
  tomorrow,
  dat,
  icon: Icon,
}: {
  label: string;
  today: string;
  tomorrow: string;
  dat: string;
  icon: React.ElementType;
}) {
  return (
    <div className="rounded-xl border bg-card overflow-hidden">
      <div className="px-4 py-3 border-b bg-muted/30">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold">{label}</span>
        </div>
      </div>
      <div className="grid grid-cols-3 divide-x text-center">
        <div className="px-3 py-3">
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Today</p>
          <p className="text-sm font-semibold mt-1 text-stone-600">{today}</p>
        </div>
        <div className="px-3 py-3 bg-emerald-50/50">
          <p className="text-[10px] text-emerald-600 uppercase tracking-wider">Tomorrow</p>
          <p className="text-sm font-semibold mt-1 text-emerald-700">{tomorrow}</p>
        </div>
        <div className="px-3 py-3 bg-violet-50/50">
          <p className="text-[10px] text-violet-500 uppercase tracking-wider">Day After</p>
          <p className="text-sm font-semibold mt-1 text-violet-700">{dat}</p>
        </div>
      </div>
    </div>
  );
}

function PipelineArrow() {
  return (
    <div className="flex items-center justify-center shrink-0 mx-1">
      <ChevronRight className="h-4 w-4 text-muted-foreground/40" />
    </div>
  );
}

function SectionArrow({ color }: { color: string }) {
  return (
    <div className="flex items-center justify-center py-1">
      <div className={`flex items-center gap-1 ${color}`}>
        <div className="h-5 w-px bg-current opacity-30" />
        <ArrowRight className="h-3 w-3 opacity-50 rotate-90" />
        <div className="h-5 w-px bg-current opacity-30" />
      </div>
    </div>
  );
}

export default function StrategyPage() {
  return (
    <div className="max-w-5xl mx-auto px-8 py-12 space-y-16">
      {/* Hero */}
      <section className="space-y-6">
        <div className="space-y-3">
          <p className="text-sm font-medium text-primary uppercase tracking-wider">
            Transformation Strategy
          </p>
          <h1 className="text-4xl font-bold tracking-tight leading-tight">
            Close More Deals
            <br />
            <span className="text-primary">Per Employee</span>
          </h1>
        </div>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
          The Exit Group runs one pipeline with three stages: M&amp;A Outlooks
          generate deal flow, Outreach converts it into revenue, and Fallout
          captures lost revenue from deals that fall through. Every minute a rep
          spends on admin instead of relationships is a deal we don&apos;t close.
        </p>
        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-xl border bg-amber-50/50 p-4 space-y-1">
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-amber-600" />
              <span className="text-sm font-semibold text-amber-900">M&amp;A Outlooks</span>
            </div>
            <p className="text-xs text-amber-700/70">
              Our marketing engine. We get paid for them, and they feed mandates
              to the outreach team.
            </p>
          </div>
          <div className="rounded-xl border bg-emerald-50/50 p-4 space-y-1">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-emerald-600" />
              <span className="text-sm font-semibold text-emerald-900">Outreach</span>
            </div>
            <p className="text-xs text-emerald-700/70">
              Our revenue generation engine. 50+ mandates, 4 pods, 15 callers
              turning targets into deals.
            </p>
          </div>
          <div className="rounded-xl border bg-violet-50/50 p-4 space-y-1">
            <div className="flex items-center gap-2">
              <RefreshCw className="h-4 w-4 text-violet-600" />
              <span className="text-sm font-semibold text-violet-900">Fallout</span>
            </div>
            <p className="text-xs text-violet-700/70">
              Straight to the bottom line. 74 active accounts &mdash; lost
              revenue from engaged searches we can recapture.
            </p>
          </div>
        </div>
      </section>

      <div className="border-t" />

      {/* ═══════════════ TECH STACK EVOLUTION ═══════════════ */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <Cpu className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-bold tracking-tight">
            Technology Stack Evolution
          </h2>
        </div>
        <p className="text-muted-foreground text-sm">
          How our tooling evolves at each phase of transformation
        </p>

        <div className="grid grid-cols-3 gap-4">
          {/* Today Column */}
          <div className="space-y-3">
            <div className="rounded-lg bg-stone-100 px-3 py-2">
              <p className="text-xs font-semibold text-stone-600 uppercase tracking-wider">Today</p>
            </div>
            <div className="space-y-2">
              <div className="rounded-lg border p-3 space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <Phone className="h-3 w-3 text-stone-500" />
                  <span className="text-[10px] font-semibold text-stone-500 uppercase tracking-wider">CRM &amp; Outreach</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">Salesforce</span>
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">SalesLoft</span>
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">Outlook</span>
                </div>
              </div>
              <div className="rounded-lg border p-3 space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <Database className="h-3 w-3 text-stone-500" />
                  <span className="text-[10px] font-semibold text-stone-500 uppercase tracking-wider">Data &amp; Research</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">Grata</span>
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">UDU</span>
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">PitchBook</span>
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">ZoomInfo</span>
                </div>
              </div>
              <div className="rounded-lg border p-3 space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <Bot className="h-3 w-3 text-stone-500" />
                  <span className="text-[10px] font-semibold text-stone-500 uppercase tracking-wider">AI &amp; Automation</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">Claude / Projects</span>
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">Perplexity</span>
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">Clay (early)</span>
                </div>
              </div>
              <div className="rounded-lg border p-3 space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <Wrench className="h-3 w-3 text-stone-500" />
                  <span className="text-[10px] font-semibold text-stone-500 uppercase tracking-wider">Enrichment &amp; Ops</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">Databricks</span>
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">Custom Web App</span>
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">Notion</span>
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">Granola</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tomorrow Column */}
          <div className="space-y-3">
            <div className="rounded-lg bg-emerald-100 px-3 py-2">
              <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">Tomorrow</p>
            </div>
            <div className="space-y-2">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/30 p-3 space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <Phone className="h-3 w-3 text-emerald-600" />
                  <span className="text-[10px] font-semibold text-emerald-600 uppercase tracking-wider">CRM &amp; Outreach</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">Salesforce</span>
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">SalesLoft</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-medium border border-emerald-200">+ AI Auto-Load</span>
                </div>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/30 p-3 space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <Database className="h-3 w-3 text-emerald-600" />
                  <span className="text-[10px] font-semibold text-emerald-600 uppercase tracking-wider">Data &amp; Research</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">Grata</span>
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">UDU</span>
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">PitchBook</span>
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">ZoomInfo</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-medium border border-emerald-200">+ AI Parallel Agents</span>
                </div>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/30 p-3 space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <Bot className="h-3 w-3 text-emerald-600" />
                  <span className="text-[10px] font-semibold text-emerald-600 uppercase tracking-wider">AI &amp; Automation</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">Claude / Projects</span>
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">Perplexity</span>
                  <span className="text-[10px] bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded font-medium">Clay</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-medium border border-emerald-200">+ Custom AI Agents</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-medium border border-emerald-200">+ AI Lead Scoring</span>
                </div>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/30 p-3 space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <MonitorSmartphone className="h-3 w-3 text-emerald-600" />
                  <span className="text-[10px] font-semibold text-emerald-600 uppercase tracking-wider">Client Experience</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  <span className="text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-medium border border-emerald-200">Client Portal</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-medium border border-emerald-200">Interactive Dashboards</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-medium border border-emerald-200">Live Thesis Updates</span>
                </div>
              </div>
            </div>
          </div>

          {/* DAT Column */}
          <div className="space-y-3">
            <div className="rounded-lg bg-violet-100 px-3 py-2">
              <p className="text-xs font-semibold text-violet-700 uppercase tracking-wider">Day After Tomorrow</p>
            </div>
            <div className="space-y-2">
              <div className="rounded-lg border border-violet-200 bg-violet-50/30 p-3 space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <Phone className="h-3 w-3 text-violet-600" />
                  <span className="text-[10px] font-semibold text-violet-600 uppercase tracking-wider">CRM &amp; Outreach</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  <span className="text-[10px] bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded font-medium border border-violet-200">Autonomous CRM</span>
                  <span className="text-[10px] bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded font-medium border border-violet-200">Self-Driving Sequences</span>
                </div>
              </div>
              <div className="rounded-lg border border-violet-200 bg-violet-50/30 p-3 space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <Database className="h-3 w-3 text-violet-600" />
                  <span className="text-[10px] font-semibold text-violet-600 uppercase tracking-wider">Data &amp; Research</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  <span className="text-[10px] bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded font-medium border border-violet-200">Pre-Indexed Databases</span>
                  <span className="text-[10px] bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded font-medium border border-violet-200">Continuous Monitoring</span>
                </div>
              </div>
              <div className="rounded-lg border border-violet-200 bg-violet-50/30 p-3 space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <Bot className="h-3 w-3 text-violet-600" />
                  <span className="text-[10px] font-semibold text-violet-600 uppercase tracking-wider">AI &amp; Automation</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  <span className="text-[10px] bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded font-medium border border-violet-200">Autonomous AI Agents</span>
                  <span className="text-[10px] bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded font-medium border border-violet-200">Predictive Intelligence</span>
                  <span className="text-[10px] bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded font-medium border border-violet-200">Conversation AI</span>
                </div>
              </div>
              <div className="rounded-lg border border-violet-200 bg-violet-50/30 p-3 space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <MonitorSmartphone className="h-3 w-3 text-violet-600" />
                  <span className="text-[10px] font-semibold text-violet-600 uppercase tracking-wider">Client Experience</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  <span className="text-[10px] bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded font-medium border border-violet-200">Live Two-Way Portal</span>
                  <span className="text-[10px] bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded font-medium border border-violet-200">Real-Time Intelligence</span>
                  <span className="text-[10px] bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded font-medium border border-violet-200">Zero Email/Calls</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t" />

      {/* ═══════════════ TODAY ═══════════════ */}
      <section className="space-y-6">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-xl bg-stone-100 flex items-center justify-center shrink-0">
            <Target className="h-6 w-6 text-stone-600" />
          </div>
          <div>
            <p className="text-xs font-medium text-stone-500 uppercase tracking-wider">
              Current State
            </p>
            <h2 className="text-2xl font-bold tracking-tight">
              Today: Manual End-to-End
            </h2>
            <p className="text-muted-foreground mt-1">
              Skilled people doing repetitive work at every stage
            </p>
          </div>
        </div>

        {/* EI Pipeline */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            <span className="text-xs font-semibold text-amber-800 uppercase tracking-wider">
              M&amp;A Outlooks
            </span>
            <span className="text-xs text-muted-foreground ml-auto">2&ndash;4 weeks per report</span>
          </div>
          <div className="flex items-center gap-0.5">
            <WorkflowStep
              label="Thesis Intake"
              sub="Email/call, manual interpretation"
              color="bg-amber-50 border-amber-200"
              accent="text-amber-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Research & Sourcing"
              sub="4 databases, one-by-one"
              color="bg-amber-50 border-amber-200"
              accent="text-amber-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Tagging & QA"
              sub="Manual classify, senior review"
              color="bg-amber-50 border-amber-200"
              accent="text-amber-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Report Delivery"
              sub="Static PDF via email"
              color="bg-amber-50 border-amber-200"
              accent="text-amber-800"
            />
          </div>
        </div>

        <SectionArrow color="text-stone-400" />

        {/* Outreach Pipeline */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
              Buy-Side Outreach
            </span>
            <span className="text-xs text-muted-foreground ml-auto">Weeks to months</span>
          </div>
          <div className="flex items-center gap-0.5">
            <WorkflowStep
              label="Client Onboarding"
              sub="Multiple calls, scope creep"
              color="bg-emerald-50 border-emerald-200"
              accent="text-emerald-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Research & Clearance"
              sub="Manual lists, days of back-and-forth"
              color="bg-emerald-50 border-emerald-200"
              accent="text-emerald-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="PE Rating & Prioritization"
              sub="Manual lead scoring, gut-based rep prioritization"
              color="bg-red-50 border-red-200"
              accent="text-red-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="CRM Load & Outreach"
              sub="India team loads SF, generic cadences"
              color="bg-amber-50 border-amber-200"
              accent="text-amber-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Client Reporting"
              sub="Manual Excel from CRM, bi-weekly Zoom reviews"
              color="bg-emerald-50 border-emerald-200"
              accent="text-emerald-800"
            />
          </div>
          <p className="text-[10px] text-red-500 font-medium pl-1">
            #1 bottleneck: rating leads as PE-eligible and prioritizing 50+ mandate pipelines &mdash; reps decide by gut, not data
          </p>
          <p className="text-[10px] text-amber-600 font-medium pl-1">
            CRM loading (India research team) and manual Excel reporting to clients add weeks of latency
          </p>
        </div>

        <SectionArrow color="text-stone-400" />

        {/* Fallout Pipeline */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-2.5 w-2.5 rounded-full bg-violet-500" />
            <span className="text-xs font-semibold text-violet-800 uppercase tracking-wider">
              Fallout / Re-Matching
            </span>
            <span className="text-xs text-muted-foreground ml-auto">Weeks per re-match</span>
          </div>
          <div className="flex items-center gap-0.5">
            <WorkflowStep
              label="Deal Collapses"
              sub="Rep manually initiates"
              color="bg-violet-50 border-violet-200"
              accent="text-violet-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="AI Buyer ID"
              sub="Claude identifies buyers (works well)"
              color="bg-violet-50 border-violet-200"
              accent="text-violet-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Sequential Outreach"
              sub="ONE buyer at a time"
              color="bg-red-50 border-red-200"
              accent="text-red-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Agreement & Intro"
              sub="Restart cycle on each failure"
              color="bg-violet-50 border-violet-200"
              accent="text-violet-800"
            />
          </div>
          <p className="text-[10px] text-red-500 font-medium pl-1">
            74 accounts stuck &mdash; sequential outreach kills deal velocity, sellers disengage
          </p>
        </div>

        {/* Today Summary */}
        <div className="rounded-xl border bg-stone-50 p-5 space-y-3">
          <p className="text-sm font-semibold">The Reality</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
            <div>
              <p className="text-2xl font-bold text-stone-700">2&ndash;4 wk</p>
              <p className="text-[10px] text-muted-foreground uppercase">Per EI report</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-stone-700">Weeks</p>
              <p className="text-[10px] text-muted-foreground uppercase">To first outreach</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-stone-700">1 at a time</p>
              <p className="text-[10px] text-muted-foreground uppercase">Fallout contacts</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-red-600">40&ndash;60%</p>
              <p className="text-[10px] text-muted-foreground uppercase">Rep time on admin</p>
            </div>
          </div>
        </div>
      </section>

      {/* Arrow transition */}
      <div className="flex justify-center">
        <div className="flex items-center gap-3 text-primary">
          <div className="h-px w-16 bg-primary/20" />
          <ArrowRight className="h-5 w-5" />
          <div className="h-px w-16 bg-primary/20" />
        </div>
      </div>

      {/* ═══════════════ TOMORROW ═══════════════ */}
      <section className="space-y-6">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
            <Zap className="h-6 w-6 text-emerald-600" />
          </div>
          <div>
            <p className="text-xs font-medium text-emerald-600 uppercase tracking-wider">
              Near-Term &mdash; 30-90 Day Sprint
            </p>
            <h2 className="text-2xl font-bold tracking-tight">
              Tomorrow: AI-Augmented Pipeline
            </h2>
            <p className="text-muted-foreground mt-1">
              AI handles the repetitive work, humans focus on relationships
            </p>
          </div>
        </div>

        {/* EI Pipeline */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            <span className="text-xs font-semibold text-amber-800 uppercase tracking-wider">
              M&amp;A Outlooks
            </span>
            <span className="text-xs text-emerald-600 font-medium ml-auto">1&ndash;2 days per report</span>
          </div>
          <div className="flex items-center gap-0.5">
            <WorkflowStep
              label="Structured Intake"
              sub="Form + AI validates completeness"
              color="bg-emerald-50 border-emerald-200"
              accent="text-emerald-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Parallel AI Sourcing"
              sub="All databases queried at once"
              color="bg-emerald-50 border-emerald-200"
              accent="text-emerald-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="AI Classification"
              sub="ML tags, human reviews edge cases"
              color="bg-emerald-50 border-emerald-200"
              accent="text-emerald-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Interactive Dashboard"
              sub="Filterable, shareable, live"
              color="bg-emerald-50 border-emerald-200"
              accent="text-emerald-800"
            />
          </div>
          <p className="text-[10px] text-emerald-600 font-medium pl-1">
            10x faster delivery &rarr; more reports &rarr; more mandates feeding the outreach engine
          </p>
        </div>

        <SectionArrow color="text-emerald-400" />

        {/* Outreach Pipeline */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
              Buy-Side Outreach
            </span>
            <span className="text-xs text-emerald-600 font-medium ml-auto">Days to first outreach</span>
          </div>
          <div className="flex items-center gap-0.5">
            <WorkflowStep
              label="Smart Onboarding"
              sub="Already underway — standardized intake via portal"
              color="bg-emerald-50 border-emerald-200"
              accent="text-emerald-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="AI Landscape + Clearance"
              sub="Auto-dedup, one-click approval"
              color="bg-emerald-50 border-emerald-200"
              accent="text-emerald-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="AI Lead Scoring & Daily Queue"
              sub="AI rates PE eligibility, prioritizes rep pipeline"
              color="bg-emerald-50 border-emerald-200"
              accent="text-emerald-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="AI Outreach + Auto CRM"
              sub="Personalized, auto-loaded to SF"
              color="bg-emerald-50 border-emerald-200"
              accent="text-emerald-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Client Portal"
              sub="Live thesis updates, client feedback, replaces Excel/Zoom"
              color="bg-emerald-50 border-emerald-200"
              accent="text-emerald-800"
            />
          </div>
          <p className="text-[10px] text-emerald-600 font-medium pl-1">
            PE rating automated &mdash; reps get prioritized AI-built lead queues. Clients see live pipeline via portal instead of bi-weekly Excel + Zoom.
          </p>
        </div>

        <SectionArrow color="text-emerald-400" />

        {/* Fallout Pipeline */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-2.5 w-2.5 rounded-full bg-violet-500" />
            <span className="text-xs font-semibold text-violet-800 uppercase tracking-wider">
              Fallout / Re-Matching
            </span>
            <span className="text-xs text-emerald-600 font-medium ml-auto">Days per re-match</span>
          </div>
          <div className="flex items-center gap-0.5">
            <WorkflowStep
              label="Auto-Detected Fallout"
              sub="CRM triggers re-matching"
              color="bg-emerald-50 border-emerald-200"
              accent="text-emerald-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="AI Matching & Ranking"
              sub="Ranked by fit + response likelihood"
              color="bg-emerald-50 border-emerald-200"
              accent="text-emerald-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Parallel Outreach"
              sub="5-10 buyers simultaneously"
              color="bg-emerald-50 border-emerald-200"
              accent="text-emerald-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Fast-Track Handoff"
              sub="Pre-built context, zero ramp-up"
              color="bg-emerald-50 border-emerald-200"
              accent="text-emerald-800"
            />
          </div>
          <p className="text-[10px] text-emerald-600 font-medium pl-1">
            5x faster re-matching &mdash; 74 accounts worked in parallel instead of one at a time
          </p>
        </div>

        {/* Tomorrow Gains */}
        <div className="rounded-xl border bg-emerald-50/50 p-5 space-y-3">
          <p className="text-sm font-semibold text-emerald-900">What Changes</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <Gauge className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-xs font-semibold text-emerald-800">Speed</span>
              </div>
              <p className="text-xs text-emerald-700/70">
                EI reports in days not weeks. First outreach in days not months. Fallout re-matched 5x faster.
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-xs font-semibold text-emerald-800">Quality</span>
              </div>
              <p className="text-xs text-emerald-700/70">
                AI-personalized outreach. Cleaner data. Better buyer matching. Interactive reports clients actually use.
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-xs font-semibold text-emerald-800">Capacity</span>
              </div>
              <p className="text-xs text-emerald-700/70">
                5-10x more EI reports. 2-3x outreach per mandate. 5x concurrent fallout re-matches. Same team.
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <DollarSign className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-xs font-semibold text-emerald-800">Output Per Employee</span>
              </div>
              <p className="text-xs text-emerald-700/70">
                2-3x capacity per internal employee. Reps spend 2x more time selling. Outsourced research headcount reduced.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Arrow transition */}
      <div className="flex justify-center">
        <div className="flex items-center gap-3 text-violet-500">
          <div className="h-px w-16 bg-violet-200" />
          <ArrowRight className="h-5 w-5" />
          <div className="h-px w-16 bg-violet-200" />
        </div>
      </div>

      {/* ═══════════════ DAY AFTER TOMORROW ═══════════════ */}
      <section className="space-y-6">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-xl bg-violet-100 flex items-center justify-center shrink-0">
            <Brain className="h-6 w-6 text-violet-600" />
          </div>
          <div>
            <p className="text-xs font-medium text-violet-500 uppercase tracking-wider">
              Long-Term Vision
            </p>
            <h2 className="text-2xl font-bold tracking-tight">
              Day After Tomorrow: Autonomous Pipeline
            </h2>
            <p className="text-muted-foreground mt-1">
              AI runs the pipeline end-to-end, humans handle strategy and relationships
            </p>
          </div>
        </div>

        {/* EI Pipeline */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            <span className="text-xs font-semibold text-amber-800 uppercase tracking-wider">
              M&amp;A Outlooks
            </span>
            <span className="text-xs text-violet-600 font-medium ml-auto">Always-on, real-time</span>
          </div>
          <div className="flex items-center gap-0.5">
            <WorkflowStep
              label="Conversational Thesis"
              sub="AI dialogue replaces email chains"
              color="bg-violet-50 border-violet-200"
              accent="text-violet-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Continuous Landscape"
              sub="Always monitoring, never stale"
              color="bg-violet-50 border-violet-200"
              accent="text-violet-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Self-Validating Intel"
              sub="Auto-validates, confidence scores"
              color="bg-violet-50 border-violet-200"
              accent="text-violet-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Living Report"
              sub="Real-time dashboard, proactive alerts"
              color="bg-violet-50 border-violet-200"
              accent="text-violet-800"
            />
          </div>
        </div>

        <SectionArrow color="text-violet-400" />

        {/* Outreach Pipeline */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
              Buy-Side Outreach
            </span>
            <span className="text-xs text-violet-600 font-medium ml-auto">Hours to first outreach</span>
          </div>
          <div className="flex items-center gap-0.5">
            <WorkflowStep
              label="Intelligent Onboarding"
              sub="AI learns from historical mandates"
              color="bg-violet-50 border-violet-200"
              accent="text-violet-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Instant Landscape"
              sub="Pre-indexed, lists in seconds"
              color="bg-violet-50 border-violet-200"
              accent="text-violet-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Self-Driving Outreach"
              sub="Autonomous multi-channel, adapting"
              color="bg-violet-50 border-violet-200"
              accent="text-violet-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Predictive Pipeline"
              sub="Forecasts probability, flags stalls"
              color="bg-violet-50 border-violet-200"
              accent="text-violet-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Live Two-Way Portal"
              sub="No calls/email — clients update stage & status directly"
              color="bg-violet-50 border-violet-200"
              accent="text-violet-800"
            />
          </div>
          <p className="text-[10px] text-violet-600 font-medium pl-1">
            Pipeline calls eliminated &mdash; PE clients interact directly in portal to update deal stages, killing email back-and-forth
          </p>
        </div>

        <SectionArrow color="text-violet-400" />

        {/* Fallout Pipeline */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-2.5 w-2.5 rounded-full bg-violet-500" />
            <span className="text-xs font-semibold text-violet-800 uppercase tracking-wider">
              Fallout / Re-Matching
            </span>
            <span className="text-xs text-violet-600 font-medium ml-auto">Instant &mdash; before fallout declared</span>
          </div>
          <div className="flex items-center gap-0.5">
            <WorkflowStep
              label="Predictive Detection"
              sub="AI spots distress before collapse"
              color="bg-violet-50 border-violet-200"
              accent="text-violet-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Deep Matching"
              sub="Behavior, portfolio gaps, timing"
              color="bg-violet-50 border-violet-200"
              accent="text-violet-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Autonomous Outreach"
              sub="AI agents qualify buyer interest"
              color="bg-violet-50 border-violet-200"
              accent="text-violet-800"
            />
            <PipelineArrow />
            <WorkflowStep
              label="Instant Handoff"
              sub="Full context, zero ramp-up"
              color="bg-violet-50 border-violet-200"
              accent="text-violet-800"
            />
          </div>
        </div>

        {/* DAT Gains */}
        <div className="rounded-xl border bg-violet-50/50 p-5 space-y-3">
          <p className="text-sm font-semibold text-violet-900">What Changes</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <Gauge className="h-3.5 w-3.5 text-violet-600" />
                <span className="text-xs font-semibold text-violet-800">Speed</span>
              </div>
              <p className="text-xs text-violet-700/70">
                Real-time EI. Hours to outreach. Fallout re-matched before it&apos;s declared. Zero latency.
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5 text-violet-600" />
                <span className="text-xs font-semibold text-violet-800">Quality</span>
              </div>
              <p className="text-xs text-violet-700/70">
                Self-optimizing outreach. Predictive pipeline. Confidence-scored data. Zero stale information.
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-violet-600" />
                <span className="text-xs font-semibold text-violet-800">Capacity</span>
              </div>
              <p className="text-xs text-violet-700/70">
                Unlimited EI reports. 5-10x outreach. Unlimited parallel fallout. Same headcount.
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <DollarSign className="h-3.5 w-3.5 text-violet-600" />
                <span className="text-xs font-semibold text-violet-800">Output Per Employee</span>
              </div>
              <p className="text-xs text-violet-700/70">
                5-10x capacity per internal employee. Reps spend 95% of time on relationships. Outsourced research consolidated.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t" />

      {/* ═══════════════ METRICS COMPARISON ═══════════════ */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <BarChart3 className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-bold tracking-tight">
            Impact: Deals Per Employee
          </h2>
        </div>
        <p className="text-muted-foreground text-sm">
          How each stage of transformation compounds into more closed deals
          with the same team.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <MetricCard
            icon={Clock}
            label="EI Report Turnaround"
            today="2-4 weeks"
            tomorrow="1-2 days"
            dat="Real-time"
          />
          <MetricCard
            icon={Mail}
            label="Time to First Outreach"
            today="Weeks"
            tomorrow="Days"
            dat="Hours"
          />
          <MetricCard
            icon={RefreshCw}
            label="Fallout Re-Match Speed"
            today="Weeks (sequential)"
            tomorrow="Days (parallel)"
            dat="Instant (predictive)"
          />
          <MetricCard
            icon={Users}
            label="Rep Time on Selling"
            today="40-60%"
            tomorrow="~80%"
            dat="~95%"
          />
          <MetricCard
            icon={Layers}
            label="Outreach Capacity"
            today="Limited by manual"
            tomorrow="2-3x per mandate"
            dat="5-10x per mandate"
          />
          <MetricCard
            icon={DollarSign}
            label="Capacity Per Employee"
            today="Baseline"
            tomorrow="2-3x output"
            dat="5-10x output"
          />
        </div>

        {/* Bottom line */}
        <div className="rounded-xl bg-gradient-to-r from-primary/5 to-violet-50 border p-6 space-y-3">
          <h3 className="font-semibold">The Math</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
            <div className="space-y-1">
              <p className="font-semibold text-amber-800">Faster EI = More Mandates</p>
              <p>
                Reports in days instead of weeks means more PE clients served,
                more mandates generated, more revenue into the outreach engine.
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-semibold text-emerald-800">Faster Outreach = More Deals</p>
              <p>
                Reps spending 80%+ of time selling instead of on admin.
                AI-prioritized queues mean the best leads get worked first.
                2-3x more contacts per mandate.
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-semibold text-violet-800">Faster Fallout = Captured Revenue</p>
              <p>
                74 accounts worked in parallel, not sequentially. Every
                re-matched deal goes straight to the P&amp;L. Revenue that was
                walking out the door.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t" />

      {/* ═══════════════ PATH FORWARD ═══════════════ */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight">
          The Path Forward
        </h2>
        <div className="rounded-xl border bg-card p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full" style={{ backgroundColor: "#78716c" }} />
                <span className="text-sm font-semibold">Next 30 Days</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Ship parallel fallout outreach across 74 active accounts.
                Prove the model. Measure time-to-match improvement. Build
                momentum with a visible win.
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full" style={{ backgroundColor: "#059669" }} />
                <span className="text-sm font-semibold">Next 90 Days</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Accelerate Exit Insights delivery &mdash; faster, higher-quality
                reports feed more mandates downstream. Automate CRM loading.
                Launch AI Daily Lead Queue. Deploy interactive reports for first
                client.
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full" style={{ backgroundColor: "#7C3AED" }} />
                <span className="text-sm font-semibold">6-12 Months</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Expand AI across all business lines. Begin predictive
                capabilities. Position The Exit Group as the most
                technologically advanced firm in our space.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="space-y-4 pb-8">
        <h2 className="text-lg font-semibold">Transformation Team</h2>
        <div className="flex gap-4">
          <div className="rounded-xl border p-4 flex items-center gap-3 flex-1">
            <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-bold">
              R
            </div>
            <div>
              <p className="text-sm font-semibold">Reece</p>
              <p className="text-xs text-muted-foreground">Integrator</p>
            </div>
          </div>
          <div className="rounded-xl border p-4 flex items-center gap-3 flex-1">
            <div className="h-10 w-10 rounded-full bg-emerald-500 flex items-center justify-center text-white text-sm font-bold">
              J
            </div>
            <div>
              <p className="text-sm font-semibold">Jordan</p>
              <p className="text-xs text-muted-foreground">CEO</p>
            </div>
          </div>
          <div className="rounded-xl border p-4 flex items-center gap-3 flex-1">
            <div className="h-10 w-10 rounded-full bg-amber-500 flex items-center justify-center text-white text-sm font-bold">
              P
            </div>
            <div>
              <p className="text-sm font-semibold">Priyam</p>
              <p className="text-xs text-muted-foreground">AI, Automation &amp; Dev</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
