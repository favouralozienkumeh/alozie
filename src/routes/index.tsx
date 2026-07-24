import { createFileRoute } from "@tanstack/react-router";
import alozieAsset from "@/assets/alozie.png.asset.json";
import {
  Briefcase,
  CalendarDays,
  Mail,
  MessageSquare,
  Database,
  FileText,
  BarChart3,
  Users,
  Workflow,
  Search,
  Headphones,
  Chrome,
  FileSpreadsheet,
  Sparkles,
  BookOpen,
  Trello,
  ListChecks,
  Bug,
  Contact as ContactIcon,
  Clock,
  Linkedin,
  Phone,
  ArrowUpRight,
  Quote,
  Award,
  CheckCircle2,
  Target,
  TrendingUp,
  Layers,
  Radio,
  MapPin,
  Presentation,
  Receipt,
  ClipboardList,
  Kanban,
  LineChart,
  Wallet,
  PieChart,
  NotebookPen,
  Plane,
  Activity,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nkumeh Favour Alozie — Project Coordinator & Executive Assistant" },
      {
        name: "description",
        content:
          "Digital portfolio of Nkumeh Favour Alozie — Project Coordinator, Executive Assistant and Virtual Assistant. Case studies, sample documents and tools.",
      },
      {
        property: "og:title",
        content: "Nkumeh Favour Alozie — Project Coordinator & Executive Assistant",
      },
      {
        property: "og:description",
        content:
          "A premium portfolio showcasing project coordination, executive support and administrative expertise.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

const NAV = [
  { id: "about", label: "About" },
  { id: "competencies", label: "Competencies" },
  { id: "projects", label: "Projects" },
  { id: "documents", label: "Samples" },
  { id: "ai", label: "AI Stack" },
  { id: "software", label: "Software" },
  { id: "contact", label: "Contact" },
];

const COMPETENCIES = [
  { icon: Briefcase, label: "Project Coordination" },
  { icon: Users, label: "Executive Assistance" },
  { icon: CalendarDays, label: "Calendar Management" },
  { icon: Mail, label: "Email Management" },
  { icon: MessageSquare, label: "Stakeholder Communication" },
  { icon: Database, label: "Data Entry" },
  { icon: FileText, label: "Documentation" },
  { icon: BarChart3, label: "Report Writing" },
  { icon: Presentation, label: "Meeting Coordination" },
  { icon: Workflow, label: "Process Improvement" },
  { icon: Search, label: "Research" },
  { icon: Headphones, label: "Customer Support" },
  { icon: Chrome, label: "Google Workspace" },
  { icon: FileSpreadsheet, label: "Microsoft Office" },
  { icon: Sparkles, label: "AI Productivity" },
  { icon: BookOpen, label: "Notion" },
  { icon: Trello, label: "Trello" },
  { icon: ListChecks, label: "Asana" },
  { icon: Bug, label: "Jira" },
  { icon: ContactIcon, label: "CRM" },
  { icon: Clock, label: "Time Management" },
];

const PROJECTS = [
  {
    tag: "Community Impact",
    title: "Community Outreach Programme",
    summary:
      "Coordinated a multi-stakeholder outreach initiative from planning through delivery, aligning volunteers, partners and beneficiaries around a single execution plan.",
    icon: Radio,
    metrics: [
      { k: "Volunteers", v: "20+" },
      { k: "Stakeholders", v: "6" },
      { k: "Delivery", v: "On time" },
    ],
    blocks: [
      { h: "Planning", p: "Defined objectives, scope, resource plan and communication cadence." },
      { h: "Execution", p: "Coordinated logistics, task owners and daily check-ins." },
      { h: "Stakeholders", p: "Managed sponsors, volunteers and community partners with clear updates." },
      { h: "Results", p: "Delivered planned activities on schedule with post-event reporting." },
      { h: "Lessons", p: "Documented what worked and refined the playbook for future outreach." },
    ],
  },
  {
    tag: "Notion Build",
    title: "NGO Project Tracker",
    summary:
      "Designed a Notion workspace to give a small NGO a single source of truth for tasks, budget and reporting.",
    icon: Kanban,
    metrics: [
      { k: "Views", v: "5" },
      { k: "Boards", v: "Kanban + Timeline" },
      { k: "Owner clarity", v: "100%" },
    ],
    blocks: [
      { h: "Kanban Board", p: "Backlog, In progress, Blocked, Done — with owner and due date on every card." },
      { h: "Timeline", p: "Gantt-style view highlighting dependencies and milestones." },
      { h: "Budget Tracking", p: "Line-item budget with actual vs planned rollups." },
      { h: "Task Assignment", p: "Role-based views so each team member sees only their work." },
      { h: "Reporting Dashboard", p: "Weekly status snapshot for leadership decisions." },
    ],
  },
  {
    tag: "Research",
    title: "Google Forms Survey Study",
    summary:
      "End-to-end survey project — from questionnaire design to insight readout.",
    icon: LineChart,
    metrics: [
      { k: "Responses", v: "120+" },
      { k: "Sections", v: "4" },
      { k: "Turnaround", v: "10 days" },
    ],
    blocks: [
      { h: "Designed", p: "Wrote clear, unbiased questions grouped into logical sections." },
      { h: "Collected", p: "Distributed via targeted channels and monitored response rates." },
      { h: "Analysed", p: "Cleaned data and produced descriptive summaries and cross-tabs." },
      { h: "Presented", p: "Delivered a concise findings deck with recommended next steps." },
    ],
  },
  {
    tag: "Planning Exercise",
    title: "Career Seminar — Budget & Plan",
    summary:
      "A full planning artefact for a career seminar: budget, risks, timeline, communications and monitoring.",
    icon: Wallet,
    metrics: [
      { k: "Line items", v: "18" },
      { k: "Risks logged", v: "12" },
      { k: "Phases", v: "4" },
    ],
    blocks: [
      { h: "Budget", p: "Categorised costs with contingency and unit-cost reasoning." },
      { h: "Risk Register", p: "Ranked by likelihood and impact with owners and mitigations." },
      { h: "Timeline", p: "Phased schedule from concept to post-event review." },
      { h: "Communication Plan", p: "Audience map, channel, frequency and message owner." },
      { h: "Monitoring Plan", p: "KPIs, data source and review cadence for each objective." },
    ],
  },
  {
    tag: "Simulation",
    title: "Executive Support Simulation",
    summary:
      "A full week of simulated executive support covering the calendar, travel, meetings and reporting.",
    icon: Award,
    metrics: [
      { k: "Meetings", v: "22" },
      { k: "Cities", v: "3" },
      { k: "Reports", v: "Weekly" },
    ],
    blocks: [
      { h: "Calendar", p: "Colour-coded blocks for focus, meetings and travel across time zones." },
      { h: "Travel Planning", p: "Itineraries, confirmations and contingency plans in one brief." },
      { h: "Meetings", p: "Agendas, pre-reads and minutes with clear action items." },
      { h: "Presentations", p: "Prepared decks and speaker notes for executive audiences." },
      { h: "Expenses", p: "Categorised expenses reconciled against travel and events." },
      { h: "Reporting", p: "Weekly executive summary in a repeatable template." },
    ],
  },
];

const DOCS = [
  { icon: ClipboardList, title: "Meeting Agenda", desc: "Structured agenda with owners, timings and desired outcomes." },
  { icon: CalendarDays, title: "Project Timeline", desc: "Milestone view with dependencies and delivery windows." },
  { icon: FileText, title: "Weekly Report", desc: "Progress, risks, decisions needed — on one page." },
  { icon: Target, title: "Risk Register", desc: "Likelihood × impact matrix with mitigations." },
  { icon: PieChart, title: "Project Dashboard", desc: "KPIs and status roll-ups for leadership review." },
  { icon: Wallet, title: "Budget Sheet", desc: "Planned vs actual with variance commentary." },
  { icon: CalendarDays, title: "Executive Calendar", desc: "Colour-blocked week with focus and travel." },
  { icon: NotebookPen, title: "Meeting Minutes", desc: "Decisions, action items, owners and dates." },
  { icon: Plane, title: "Travel Itinerary", desc: "Flights, transfers, meetings and contacts." },
  { icon: Activity, title: "Status Report", desc: "RAG status with narrative and next steps." },
  { icon: CheckCircle2, title: "Action Tracker", desc: "Live list of open items, owners and due dates." },
];

const AI_TOOLS = [
  { name: "ChatGPT", use: "Drafting, brainstorming, structured research" },
  { name: "Microsoft Copilot", use: "Document, spreadsheet and email drafting" },
  { name: "Google Gemini", use: "Search-grounded research and summaries" },
  { name: "Claude", use: "Long-form writing, review and analysis" },
];

const SOFTWARE = [
  "Google Workspace",
  "Microsoft Office",
  "Notion",
  "Asana",
  "Trello",
  "Jira",
  "Canva",
  "Slack",
  "Zoom",
  "CRM",
  "Google Forms",
  "KoBoToolbox",
];

function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopNav />
      <Cover />
      <Profile />
      <Competencies />
      <Projects />
      <Documents />
      <AISection />
      <SoftwareSection />
      <Philosophy />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

/* ---------- NAV ---------- */
function TopNav() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-[color:var(--ivory)]/85 border-b border-border">
      <div className="mx-auto max-w-6xl px-5 md:px-8 h-14 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-[color:var(--gold)]" />
          <span className="font-serif text-[15px] tracking-tight text-[color:var(--navy-deep)]">
            Favour Nkumeh
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-[13px] text-muted-foreground">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="hover:text-[color:var(--navy-deep)] transition-colors">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden sm:inline-flex items-center gap-1.5 text-[13px] font-medium px-3.5 h-9 rounded-full bg-[color:var(--navy-deep)] text-[color:var(--primary-foreground)] hover:bg-[color:var(--navy)] transition-colors"
        >
          Get in touch <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  );
}

/* ---------- COVER ---------- */
function Cover() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[color:var(--navy-deep)]" />
      <div
        className="absolute inset-0 -z-10 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 10%, var(--gold) 0, transparent 40%), radial-gradient(circle at 80% 90%, var(--gold) 0, transparent 45%)",
        }}
      />
      <div className="mx-auto max-w-6xl px-5 md:px-8 pt-16 md:pt-24 pb-16 md:pb-24 grid md:grid-cols-[1.15fr_1fr] gap-10 md:gap-14 items-center">
        <div className="text-[color:var(--ivory)]">
          <div className="flex items-center gap-3 text-[color:var(--gold-soft)] text-xs uppercase tracking-[0.25em]">
            <span className="h-px w-8 bg-[color:var(--gold)]" />
            Digital Portfolio · 2026
          </div>
          <h1 className="mt-6 font-serif text-[44px] md:text-[64px] leading-[1.02] text-balance">
            Nkumeh Favour <span className="italic text-[color:var(--gold-soft)]">Alozie</span>
          </h1>
          <p className="mt-5 text-[15px] md:text-base text-white/75 max-w-xl leading-relaxed">
            Project Coordinator · Executive Assistant · Virtual Assistant · Administrative
            Professional.
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {["Project Coordination", "Executive Support", "Notion · Asana · Jira", "AI Productivity"].map((c) => (
              <span
                key={c}
                className="text-[12px] px-3 py-1.5 rounded-full border border-white/15 text-white/80"
              >
                {c}
              </span>
            ))}
          </div>
          <div className="mt-10 grid sm:grid-cols-3 gap-5 text-[13px]">
            <ContactLine icon={Mail} label="Email" value="favouralozien@gmail.com" href="mailto:favouralozien@gmail.com" />
            <ContactLine icon={Phone} label="Phone" value="+234 816 906 0299" href="tel:+2348169060299" />
            <ContactLine
              icon={Linkedin}
              label="LinkedIn"
              value="favour-nkumeh"
              href="https://www.linkedin.com/in/favour-nkumeh-750a85339"
            />
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-3 rounded-[28px] border border-[color:var(--gold)]/40" />
          <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full border border-[color:var(--gold)]/60" />
          <div className="relative overflow-hidden rounded-[24px] shadow-2xl">
            <img
              src={alozieAsset.url}
              alt="Portrait of Nkumeh Favour Alozie"
              className="w-full h-full object-cover aspect-[4/5]"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white/90">
              <div className="text-[11px] uppercase tracking-[0.2em]">Available for hire</div>
              <div className="h-2 w-2 rounded-full bg-[color:var(--gold)] animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactLine({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a href={href} className="group block border-t border-white/15 pt-4">
      <div className="flex items-center gap-2 text-[color:var(--gold-soft)] text-[11px] uppercase tracking-[0.18em]">
        <Icon className="h-3.5 w-3.5" /> {label}
      </div>
      <div className="mt-1.5 text-white group-hover:text-[color:var(--gold-soft)] transition-colors break-all">
        {value}
      </div>
    </a>
  );
}

/* ---------- PROFILE ---------- */
function Profile() {
  return (
    <Section id="about" eyebrow="01 · Profile" title="Professional profile">
      <div className="grid md:grid-cols-[2fr_1fr] gap-10">
        <div className="space-y-5 text-[15px] leading-[1.75] text-[color:var(--navy)]">
          <p>
            I am a <strong>Project Coordinator and Executive Support professional</strong> with over
            three years of experience coordinating projects, managing administrative operations,
            supporting executives, and improving workflows. I enjoy bringing structure to
            fast-moving environments by organizing information, coordinating teams, managing
            documentation, and ensuring projects are delivered efficiently.
          </p>
          <p>
            My passion lies in helping organizations operate smoothly through effective
            communication, attention to detail, and proactive problem-solving. I continuously
            invest in learning modern workplace technologies including Google Workspace, Microsoft
            Office, Notion, Trello, Asana, Jira, CRM systems, and AI productivity tools.
          </p>
        </div>
        <aside className="rounded-2xl bg-white border border-border p-6 shadow-sm">
          <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">At a glance</div>
          <ul className="mt-4 space-y-3.5 text-sm">
            {[
              ["Experience", "3+ years"],
              ["Focus", "Coordination · Executive support"],
              ["Location", "Nigeria — remote friendly"],
              ["Availability", "Open to opportunities"],
            ].map(([k, v]) => (
              <li key={k} className="flex items-baseline justify-between gap-4 border-b border-dashed border-border pb-2 last:border-0">
                <span className="text-muted-foreground">{k}</span>
                <span className="text-right text-[color:var(--navy-deep)] font-medium">{v}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}

/* ---------- COMPETENCIES ---------- */
function Competencies() {
  return (
    <Section id="competencies" eyebrow="02 · Skills" title="Core competencies">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {COMPETENCIES.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="group relative rounded-xl border border-border bg-white p-4 hover:border-[color:var(--gold)] transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center h-9 w-9 rounded-lg bg-[color:var(--navy-deep)] text-[color:var(--gold-soft)]">
                <Icon className="h-4 w-4" />
              </span>
              <span className="text-sm font-medium text-[color:var(--navy-deep)]">{label}</span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- PROJECTS ---------- */
function Projects() {
  return (
    <Section id="projects" eyebrow="03 · Case studies" title="Selected projects">
      <div className="space-y-6">
        {PROJECTS.map((p, i) => (
          <article
            key={p.title}
            className="rounded-2xl border border-border bg-white overflow-hidden"
          >
            <div className="grid md:grid-cols-[220px_1fr]">
              <div className="bg-[color:var(--navy-deep)] text-white p-6 flex md:flex-col justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[color:var(--gold-soft)]">
                    Case {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="mt-2 font-serif text-xl leading-tight">{p.tag}</div>
                </div>
                <span className="inline-flex items-center justify-center h-11 w-11 rounded-xl bg-white/5 border border-white/10 text-[color:var(--gold-soft)]">
                  <p.icon className="h-5 w-5" />
                </span>
              </div>
              <div className="p-6 md:p-8">
                <h3 className="font-serif text-2xl text-[color:var(--navy-deep)] text-balance">{p.title}</h3>
                <p className="mt-2.5 text-[14.5px] text-muted-foreground leading-relaxed max-w-2xl">
                  {p.summary}
                </p>
                <div className="mt-5 flex flex-wrap gap-6 text-sm">
                  {p.metrics.map((m) => (
                    <div key={m.k}>
                      <div className="font-serif text-2xl text-[color:var(--navy-deep)]">{m.v}</div>
                      <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                        {m.k}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-4">
                  {p.blocks.map((b, bi) => (
                    <div key={b.h} className="flex gap-3">
                      <div className="flex flex-col items-center pt-1">
                        <span className="h-5 w-5 rounded-full border border-[color:var(--gold)] text-[10px] flex items-center justify-center text-[color:var(--navy)] font-medium">
                          {bi + 1}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[color:var(--navy-deep)]">{b.h}</div>
                        <div className="text-[13.5px] text-muted-foreground leading-relaxed">{b.p}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ---------- DOCUMENTS ---------- */
function Documents() {
  return (
    <Section id="documents" eyebrow="04 · Deliverables" title="Sample documents">
      <p className="text-muted-foreground max-w-2xl -mt-4 mb-8 text-[15px]">
        Reusable templates I have built and used across coordination and executive support work.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {DOCS.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="group rounded-xl border border-border bg-white p-5 hover:shadow-md hover:-translate-y-0.5 transition-all">
            <div className="flex items-start justify-between">
              <span className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-[color:var(--gold)]/15 text-[color:var(--navy-deep)]">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Template</span>
            </div>
            <div className="mt-4 font-serif text-lg text-[color:var(--navy-deep)]">{title}</div>
            <p className="mt-1 text-[13.5px] text-muted-foreground leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- AI ---------- */
function AISection() {
  return (
    <Section id="ai" eyebrow="05 · Modern workflow" title="AI productivity">
      <div className="grid md:grid-cols-[1fr_1.3fr] gap-10">
        <div>
          <p className="text-[15px] leading-[1.75] text-[color:var(--navy)]">
            I use AI tools responsibly to accelerate research, drafting, meeting summaries,
            brainstorming and light workflow automation — always with human review before anything
            leaves my desk.
          </p>
          <div className="mt-6 rounded-xl border border-border bg-white p-5">
            <div className="flex items-center gap-2 text-[color:var(--navy-deep)] font-semibold">
              <Sparkles className="h-4 w-4 text-[color:var(--gold)]" /> How I use it
            </div>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>· Structured research and comparison tables</li>
              <li>· Draft first-pass emails, briefs and reports</li>
              <li>· Summarise long documents and meeting notes</li>
              <li>· Build repeatable templates and checklists</li>
              <li>· Automate small, well-scoped admin tasks</li>
            </ul>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {AI_TOOLS.map((t) => (
            <div key={t.name} className="rounded-xl border border-border bg-white p-5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[color:var(--gold)]" />
                <div className="font-serif text-lg text-[color:var(--navy-deep)]">{t.name}</div>
              </div>
              <p className="mt-2 text-[13.5px] text-muted-foreground leading-relaxed">{t.use}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------- SOFTWARE ---------- */
function SoftwareSection() {
  return (
    <Section id="software" eyebrow="06 · Toolkit" title="Software proficiency">
      <div className="overflow-hidden rounded-2xl border border-border bg-white">
        <table className="w-full text-sm">
          <thead className="bg-[color:var(--navy-deep)] text-[color:var(--ivory)]">
            <tr>
              <th className="text-left font-medium py-3.5 px-5 tracking-wide">Tool</th>
              <th className="text-right font-medium py-3.5 px-5 tracking-wide">Proficiency</th>
            </tr>
          </thead>
          <tbody>
            {SOFTWARE.map((s, i) => (
              <tr
                key={s}
                className={i % 2 ? "bg-[color:var(--muted)]/40" : ""}
              >
                <td className="py-3 px-5 text-[color:var(--navy-deep)] font-medium">{s}</td>
                <td className="py-3 px-5 text-right">
                  <span className="text-[color:var(--gold)] tracking-wider" aria-label="5 out of 5 stars">
                    ★★★★★
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

/* ---------- PHILOSOPHY ---------- */
function Philosophy() {
  return (
    <Section id="philosophy" eyebrow="07 · Work philosophy" title="How I work">
      <figure className="relative rounded-2xl bg-[color:var(--navy-deep)] text-[color:var(--ivory)] p-8 md:p-14 overflow-hidden">
        <Quote className="absolute top-6 right-6 h-16 w-16 text-[color:var(--gold)]/25" />
        <blockquote className="relative font-serif text-2xl md:text-3xl leading-[1.3] text-balance max-w-3xl">
          Great project coordination isn&#x2019;t just about checking boxes — it&#x2019;s about
          helping people do their best work. I take ownership, communicate clearly, stay organized
          under pressure, and continuously look for better ways to improve processes.
        </blockquote>
        <figcaption className="relative mt-8 flex items-center gap-3 text-[color:var(--gold-soft)] text-xs uppercase tracking-[0.25em]">
          <span className="h-px w-8 bg-[color:var(--gold)]" /> Favour Nkumeh Alozie
        </figcaption>
      </figure>
    </Section>
  );
}

/* ---------- TESTIMONIALS ---------- */
function Testimonials() {
  return (
    <Section id="testimonials" eyebrow="08 · References" title="Testimonials">
      <div className="rounded-2xl border border-dashed border-border bg-white p-8 md:p-12 text-center">
        <span className="inline-flex items-center justify-center h-11 w-11 rounded-full bg-[color:var(--gold)]/15 text-[color:var(--navy-deep)] mx-auto">
          <Quote className="h-5 w-5" />
        </span>
        <p className="mt-4 max-w-xl mx-auto text-[15px] text-muted-foreground leading-relaxed">
          Professional references and written feedback are available on request. This section is
          curated as new endorsements are collected — with permission from each referee.
        </p>
        <a
          href="#contact"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[color:var(--navy-deep)] border-b border-[color:var(--gold)] pb-0.5"
        >
          Request references <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </Section>
  );
}

/* ---------- CONTACT ---------- */
function Contact() {
  return (
    <Section id="contact" eyebrow="09 · Contact" title="Let's work together">
      <div className="grid md:grid-cols-[1.2fr_1fr] gap-8 items-start">
        <div>
          <p className="text-[15px] leading-[1.75] text-[color:var(--navy)] max-w-xl">
            I&#x2019;m available for project coordination, executive assistance and virtual
            assistant roles — on-site and remote. The fastest way to reach me is email or LinkedIn.
          </p>
          <div className="mt-8 space-y-3">
            <ContactRow
              icon={Mail}
              label="Email"
              value="favouralozien@gmail.com"
              href="mailto:favouralozien@gmail.com"
            />
            <ContactRow
              icon={Phone}
              label="Phone"
              value="+234 816 906 0299"
              href="tel:+2348169060299"
            />
            <ContactRow
              icon={Linkedin}
              label="LinkedIn"
              value="linkedin.com/in/favour-nkumeh"
              href="https://www.linkedin.com/in/favour-nkumeh-750a85339?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            />
            <ContactRow icon={MapPin} label="Location" value="Nigeria · Open to remote" />
          </div>
        </div>
        <a
          href="mailto:favouralozien@gmail.com"
          className="group rounded-2xl bg-[color:var(--navy-deep)] text-[color:var(--ivory)] p-8 md:p-10 block hover:bg-[color:var(--navy)] transition-colors"
        >
          <div className="text-[11px] uppercase tracking-[0.25em] text-[color:var(--gold-soft)]">
            Start a conversation
          </div>
          <div className="mt-3 font-serif text-3xl leading-tight text-balance">
            Have a role or project in mind?
          </div>
          <div className="mt-6 inline-flex items-center gap-2 text-sm border-b border-[color:var(--gold)] pb-0.5">
            Send an email
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </a>
      </div>
    </Section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-center gap-4 py-3 border-b border-border">
      <span className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-white border border-border text-[color:var(--navy-deep)]">
        <Icon className="h-4 w-4" />
      </span>
      <div className="flex-1">
        <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{label}</div>
        <div className="text-[color:var(--navy-deep)] font-medium break-all">{value}</div>
      </div>
      {href && <ArrowUpRight className="h-4 w-4 text-muted-foreground" />}
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {inner}
    </a>
  ) : (
    inner
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  return (
    <footer className="border-t border-border mt-12">
      <div className="mx-auto max-w-6xl px-5 md:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--gold)]" />
          <span>© {new Date().getFullYear()} Nkumeh Favour Alozie — Digital Portfolio</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="mailto:favouralozien@gmail.com" className="hover:text-[color:var(--navy-deep)]">
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/favour-nkumeh-750a85339"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[color:var(--navy-deep)]"
          >
            LinkedIn
          </a>
          <a href="tel:+2348169060299" className="hover:text-[color:var(--navy-deep)]">
            Phone
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ---------- SECTION SHELL ---------- */
function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8 py-16 md:py-24">
        <div className="flex items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              <span className="h-px w-8 bg-[color:var(--gold)]" />
              {eyebrow}
            </div>
            <h2 className="mt-3 font-serif text-3xl md:text-[42px] leading-[1.05] text-[color:var(--navy-deep)] text-balance">
              {title}
            </h2>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
