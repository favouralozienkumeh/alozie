import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import alozieAsset from "@/assets/alozie.png.asset.json";
import {
  ArrowUpRight,
  ArrowRight,
  Download,
  Mail,
  Phone,
  Linkedin,
  MapPin,
  Calendar,
  Sparkles,
  Target,
  Users,
  Workflow,
  FileText,
  BarChart3,
  Briefcase,
  MessageSquare,
  Database,
  Search,
  Chrome,
  FileSpreadsheet,
  Trello,
  ListChecks,
  Bug,
  Headphones,
  Clock,
  BookOpen,
  Award,
  CheckCircle2,
  Quote,
  Compass,
  Layers,
  Zap,
  ShieldCheck,
  Brain,
  Rocket,
  Star,
} from "lucide-react";

const portrait = alozieAsset.url;
const OG_IMAGE =
  "https://id-preview--949dc3cf-3898-498d-abe4-8031334f1686.lovable.app" + portrait;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nkumeh Favour Alozie — Project Manager & Executive VA Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Nkumeh Favour Alozie — Project Manager, Executive Virtual Assistant, Operations Coordinator, and AI & Automation enthusiast helping teams deliver better results.",
      },
      { property: "og:title", content: "Nkumeh Favour Alozie — Portfolio" },
      {
        property: "og:description",
        content:
          "Project management, executive support, operations coordination, and AI-driven productivity — built for founders, executives, and global teams.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
  }),
  component: Portfolio,
});

/* -------------------- helpers -------------------- */

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).style.opacity = "1";
            (e.target as HTMLElement).style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.12 },
    );
    el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((child, i) => {
      child.style.opacity = "0";
      child.style.transform = "translateY(24px)";
      child.style.transition = `opacity .8s cubic-bezier(.16,1,.3,1) ${i * 60}ms, transform .8s cubic-bezier(.16,1,.3,1) ${i * 60}ms`;
      io.observe(child);
    });
    return () => io.disconnect();
  }, []);
  return ref;
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver((ents) => {
      ents.forEach((e) => {
        if (e.isIntersecting) {
          const start = performance.now();
          const dur = 1400;
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / dur);
            setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
            if (p < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
          io.disconnect();
        }
      });
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

function MagneticButton({
  children,
  href,
  variant = "primary",
  onClick,
}: {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "ghost";
  onClick?: () => void;
}) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${x * 0.18}px, ${y * 0.25}px)`;
    };
    const onLeave = () => {
      el.style.transform = "translate(0,0)";
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);
  const base =
    "group relative inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-colors duration-300 will-change-transform";
  const styles =
    variant === "primary"
      ? "bg-[color:var(--ember)] text-black hover:bg-[color:var(--ember-hi)]"
      : "border border-[color:var(--hairline)] text-white hover:border-[color:var(--ember)]";
  return (
    <a ref={ref} href={href} onClick={onClick} className={`${base} ${styles}`}>
      {children}
    </a>
  );
}

/* -------------------- data -------------------- */

const services = [
  { n: "01", icon: Target, t: "Project Management", d: "End-to-end project planning, execution, and delivery with clear milestones." },
  { n: "02", icon: Users, t: "Executive Virtual Assistance", d: "Confidential support for founders and executives — inbox, calendar, follow-ups." },
  { n: "03", icon: Workflow, t: "Operations Coordination", d: "Systems, SOPs and cross-functional workflows that scale with your team." },
  { n: "04", icon: Calendar, t: "Calendar & Email", d: "Zero-inbox routines, meeting orchestration, and priority triage." },
  { n: "05", icon: FileText, t: "Project Documentation", d: "Charters, briefs, status reports, and knowledge bases teams actually use." },
  { n: "06", icon: MessageSquare, t: "Meeting Coordination", d: "Agendas, minutes, action logs and stakeholder follow-through." },
  { n: "07", icon: Database, t: "CRM Management", d: "Pipeline hygiene, segmentation, and reporting across HubSpot, Zoho, Zendesk." },
  { n: "08", icon: Chrome, t: "Google Workspace", d: "Docs, Sheets, Drive, Calendar, and Meet — set up for productivity." },
  { n: "09", icon: FileSpreadsheet, t: "Microsoft Office", d: "Word, Excel, Outlook, PowerPoint — executive-grade documents." },
  { n: "10", icon: Sparkles, t: "AI Productivity", d: "Prompting, GPT-powered workflows, automation and content ops." },
  { n: "11", icon: Zap, t: "Workflow Automation", d: "Zapier, Make, Notion automations — remove manual toil." },
  { n: "12", icon: Search, t: "Research & Reporting", d: "Market research, briefs, and decision-ready summaries." },
  { n: "13", icon: Headphones, t: "Stakeholder Communication", d: "Clear updates across leaders, clients and cross-functional teams." },
  { n: "14", icon: BarChart3, t: "Data Management", d: "Trackers, dashboards, and clean data across tools." },
  { n: "15", icon: Briefcase, t: "Administrative Support", d: "Travel, expenses, procurement, and personal admin done right." },
];

const values = [
  { icon: Layers, t: "Highly Organized", d: "Structure wins. I turn chaos into calm, trackable systems." },
  { icon: MessageSquare, t: "Strong Communication", d: "Crisp writing, clean updates, no ambiguity for stakeholders." },
  { icon: Compass, t: "Problem Solver", d: "Root-cause first. Simple, durable fixes over quick patches." },
  { icon: CheckCircle2, t: "Attention to Detail", d: "Nothing slips — from calendars to case study copy." },
  { icon: Brain, t: "Fast Learner", d: "New tool, new industry, new team — I ramp fast." },
  { icon: Star, t: "Leadership Mindset", d: "I own outcomes and lift the standard around me." },
  { icon: ShieldCheck, t: "Confidentiality", d: "Discretion is a default, not a policy." },
  { icon: Briefcase, t: "Business Focused", d: "Every action tied to a business result." },
  { icon: Rocket, t: "Continuous Improvement", d: "Retros, reviews, and better every sprint." },
];

const projects = [
  {
    tag: "NGO Ops",
    title: "NGO Project Tracker in Notion",
    overview: "A unified Notion workspace for tracking programs, donors, budgets and field activities for a community NGO.",
    objectives: "Give leadership real-time visibility into program progress and donor commitments.",
    challenges: "Fragmented spreadsheets, inconsistent reporting cadence, and no single source of truth.",
    solution: "Designed a relational Notion system with linked databases, roll-ups and automated status views.",
    tools: ["Notion", "Google Sheets", "Slack"],
    outcome: "40% faster reporting cycle and 100% donor-report on-time delivery.",
  },
  {
    tag: "Training",
    title: "Digital Skills Training Program",
    overview: "Coordinated a cohort-based digital skills program for early-career professionals.",
    objectives: "Enroll, onboard and graduate learners with measurable skill uplift.",
    challenges: "Distributed learners, mentor scheduling, and progress tracking.",
    solution: "Built a training ops backbone with Trello boards, Google Forms assessments and weekly reporting.",
    tools: ["Trello", "Google Forms", "Google Meet"],
    outcome: "92% completion rate across three cohorts.",
  },
  {
    tag: "Community",
    title: "Community Outreach Project",
    overview: "Planned and executed a community outreach initiative reaching 500+ residents.",
    objectives: "Deliver a coordinated field event with volunteers, vendors and stakeholders.",
    challenges: "Tight timeline, multi-party coordination, and on-day logistics.",
    solution: "RACI matrix, run-of-show, risk register and daily standups in the week of execution.",
    tools: ["Asana", "Google Docs", "WhatsApp"],
    outcome: "Delivered on time, under budget, with zero critical incidents.",
  },
  {
    tag: "Executive",
    title: "Executive Calendar Management System",
    overview: "Redesigned a founder's calendar and inbox operating rhythm.",
    objectives: "Protect deep-work blocks and eliminate scheduling friction.",
    challenges: "Overbooked days, timezone conflicts, and reactive inbox.",
    solution: "Priority framework, buffer blocks, templated replies and delegated triage.",
    tools: ["Google Calendar", "Gmail", "Calendly"],
    outcome: "12+ hours of reclaimed deep-work time per week.",
  },
  {
    tag: "Automation",
    title: "Workflow Automation Demo",
    overview: "Automated a lead-to-CRM-to-onboarding flow for a service business.",
    objectives: "Cut manual data entry and shorten onboarding time.",
    challenges: "Manual copy-paste between form, CRM and drive folders.",
    solution: "Zapier + Make routed leads, created CRM records, provisioned folders, and sent welcome sequences.",
    tools: ["Zapier", "Make", "HubSpot", "Google Drive"],
    outcome: "Onboarding time reduced from 2 days to 15 minutes.",
  },
  {
    tag: "PMO",
    title: "Project Budget & Risk Dashboard",
    overview: "A living dashboard for budget burn, risk register and milestone health.",
    objectives: "Give sponsors weekly clarity without another status meeting.",
    challenges: "Data trapped in silos and stale weekly decks.",
    solution: "Sheets model + charted dashboard with owner assignments and RAG status.",
    tools: ["Google Sheets", "Looker Studio", "Jira"],
    outcome: "Cancelled the weekly status meeting — stakeholders self-serve.",
  },
];

const skills = [
  { t: "Project Management", v: 92 },
  { t: "Operations", v: 90 },
  { t: "Executive Support", v: 95 },
  { t: "Google Workspace", v: 94 },
  { t: "Microsoft Office", v: 90 },
  { t: "Notion", v: 92 },
  { t: "Asana", v: 88 },
  { t: "Trello", v: 90 },
  { t: "Jira", v: 82 },
  { t: "CRM (HubSpot/Zoho)", v: 85 },
  { t: "Zendesk", v: 80 },
  { t: "AI Tools", v: 90 },
  { t: "Communication", v: 95 },
  { t: "Documentation", v: 93 },
  { t: "Research", v: 88 },
  { t: "Scheduling", v: 94 },
  { t: "Reporting", v: 90 },
  { t: "Problem Solving", v: 92 },
  { t: "Leadership", v: 88 },
];

const certifications = [
  { y: "2026", t: "AI Productivity & Prompting", by: "Continuous learning track" },
  { y: "2025", t: "Project Management Foundations", by: "Google / Coursera" },
  { y: "2025", t: "Notion for Teams", by: "Notion Academy" },
  { y: "2024", t: "Asana Workflow Specialist", by: "Asana Academy" },
  { y: "2024", t: "Trello Project Boards", by: "Atlassian Learning" },
  { y: "2024", t: "Jira Fundamentals", by: "Atlassian Learning" },
  { y: "2024", t: "CRM Essentials", by: "HubSpot Academy" },
  { y: "2023", t: "Zendesk Support Agent", by: "Zendesk Training" },
  { y: "2023", t: "Google Workspace Administration", by: "Google" },
  { y: "2023", t: "Microsoft Office Specialist Track", by: "Microsoft Learn" },
];

const testimonials = [
  {
    q: "Favour turned our operations from reactive to proactive. Every meeting has an agenda, every project has an owner, and every deadline is met.",
    n: "Program Director",
    r: "Community NGO",
  },
  {
    q: "One of the most organized professionals I've worked with. She thinks two weeks ahead and quietly removes blockers before they surface.",
    n: "Startup Founder",
    r: "SaaS company",
  },
  {
    q: "Her documentation is the reason our team scaled without chaos. Clear, consistent, and actually maintained.",
    n: "Operations Lead",
    r: "Consulting firm",
  },
  {
    q: "Reliable under pressure and calm in every room. Executives trust her instantly — and so do their calendars.",
    n: "Executive Coach",
    r: "Independent",
  },
];

const posts = [
  { t: "Lessons I've Learned Managing Projects", c: "Field notes on kick-offs, status rituals, and the meetings you should cancel." },
  { t: "How AI Is Changing Executive Support", c: "Practical GPT workflows that give hours back to founders and their teams." },
  { t: "5 Habits of High Performing Teams", c: "What consistently high-output teams do differently — and how to install it." },
  { t: "Building Better Systems", c: "From SOP to self-serve: designing operations people actually follow." },
  { t: "Project Planning Mistakes", c: "The five planning mistakes I see most and the one-page fix for each." },
  { t: "Leadership and Accountability", c: "Ownership beats authority. Building an accountable culture, quietly." },
];

/* -------------------- component -------------------- */

function Portfolio() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const revealHero = useReveal<HTMLDivElement>();
  const revealAbout = useReveal<HTMLElement>();
  const revealServices = useReveal<HTMLElement>();
  const revealWhy = useReveal<HTMLElement>();
  const revealProjects = useReveal<HTMLElement>();
  const revealSkills = useReveal<HTMLElement>();
  const revealCerts = useReveal<HTMLElement>();
  const revealTest = useReveal<HTMLElement>();
  const revealBlog = useReveal<HTMLElement>();
  const revealResume = useReveal<HTMLElement>();
  const revealContact = useReveal<HTMLElement>();

  // Mouse-following gradient
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      el.style.setProperty("--mx", `${e.clientX}px`);
      el.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-background text-white">
      {/* Mouse gradient */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 opacity-60"
        style={{
          background:
            "radial-gradient(600px circle at var(--mx,50%) var(--my,20%), rgba(255,106,0,0.10), transparent 60%)",
        }}
      />

      <Nav />

      <main className="relative z-10">
        {/* HERO */}
        <section ref={revealHero} className="relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
          <div
            aria-hidden
            className="absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full blur-3xl animate-ember-pulse"
            style={{ background: "radial-gradient(closest-side, rgba(255,106,0,0.35), transparent)" }}
          />
          <div
            aria-hidden
            className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full blur-3xl animate-float-y"
            style={{ background: "radial-gradient(closest-side, rgba(255,138,0,0.25), transparent)" }}
          />

          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 pb-24 pt-32 lg:grid-cols-[1.15fr_0.85fr] lg:pt-40">
            <div>
              <div data-reveal className="inline-flex items-center gap-2 rounded-full border border-[color:var(--hairline)] bg-white/[0.02] px-3 py-1.5 text-xs text-[color:var(--muted-2)] backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--ember)] shadow-[0_0_12px_var(--ember)]" />
                Available for new projects — 2026
              </div>

              <h1
                data-reveal
                className="mt-6 text-balance text-[54px] font-black leading-[0.98] tracking-tight sm:text-[72px] lg:text-[86px]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Hi, I'm <span className="text-[color:var(--ember)]">Nkumeh</span>
                <br />
                Favour Alozie.
              </h1>

              <p
                data-reveal
                className="mt-6 max-w-xl text-balance text-[22px] font-medium leading-[1.25] text-white/90 sm:text-[26px]"
              >
                Project Manager & Executive Operations Professional helping teams deliver better results.
              </p>

              <p data-reveal className="mt-5 max-w-xl text-[16px] leading-relaxed text-[color:var(--muted-2)]">
                I help businesses, startups, NGOs, and executives stay organized, streamline operations,
                coordinate projects, and improve productivity through efficient systems and modern digital tools.
              </p>

              <div data-reveal className="mt-9 flex flex-wrap items-center gap-3">
                <MagneticButton href="#projects">
                  View Portfolio <ArrowRight className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton href="#resume" variant="ghost">
                  <Download className="h-4 w-4" /> Download Resume
                </MagneticButton>
                <MagneticButton href="#contact" variant="ghost">
                  Let's Work Together <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>

              <div data-reveal className="mt-12 grid max-w-lg grid-cols-3 gap-8">
                <Stat n={40} suffix="+" l="Projects delivered" />
                <Stat n={12} suffix="+" l="Tools mastered" />
                <Stat n={98} suffix="%" l="On-time delivery" />
              </div>
            </div>

            {/* Portrait */}
            <div data-reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] w-full">
                <div
                  aria-hidden
                  className="absolute -inset-6 rounded-[36px] blur-2xl opacity-60 animate-ember-pulse"
                  style={{ background: "radial-gradient(closest-side, rgba(255,106,0,0.4), transparent)" }}
                />
                <div className="absolute inset-0 rounded-[28px] border border-[color:var(--hairline)] bg-[color:var(--card)] overflow-hidden">
                  <img
                    src={portrait}
                    alt="Nkumeh Favour Alozie, Project Manager and Executive Virtual Assistant"
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 55%, rgba(5,5,5,0.65) 100%), radial-gradient(120% 60% at 100% 0%, rgba(255,106,0,0.18), transparent 60%)",
                    }}
                  />
                </div>

                {/* floating cards */}
                <div className="absolute -left-6 top-10 hidden animate-float-y rounded-2xl border border-[color:var(--hairline)] bg-[color:var(--card)]/90 px-4 py-3 backdrop-blur sm:block">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-[color:var(--ember)]/15 p-2 text-[color:var(--ember)]">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs text-[color:var(--muted-2)]">Status</div>
                      <div className="text-sm font-medium">On track — 6 projects</div>
                    </div>
                  </div>
                </div>
                <div className="absolute -right-4 bottom-8 hidden animate-float-x rounded-2xl border border-[color:var(--hairline)] bg-[color:var(--card)]/90 px-4 py-3 backdrop-blur sm:block">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-[color:var(--ember)]/15 p-2 text-[color:var(--ember)]">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs text-[color:var(--muted-2)]">AI Ops</div>
                      <div className="text-sm font-medium">Workflows automated</div>
                    </div>
                  </div>
                </div>

                {/* geometric */}
                <svg aria-hidden className="absolute -right-8 -top-8 h-24 w-24 text-[color:var(--ember)] animate-float-y" viewBox="0 0 100 100" fill="none">
                  <circle cx="50" cy="50" r="46" stroke="currentColor" strokeOpacity="0.4" />
                  <circle cx="50" cy="50" r="30" stroke="currentColor" strokeOpacity="0.25" />
                </svg>
              </div>
            </div>
          </div>

          {/* marquee */}
          <div className="hairline-t hairline-b relative overflow-hidden py-5">
            <div className="flex w-[200%] animate-marquee gap-14 whitespace-nowrap text-[color:var(--muted-2)]">
              {[...Array(2)].flatMap((_, k) =>
                ["Notion", "Asana", "Trello", "Jira", "Google Workspace", "Microsoft 365", "HubSpot", "Zendesk", "Slack", "Zapier", "Make", "ChatGPT"].map(
                  (t) => (
                    <span key={`${k}-${t}`} className="text-sm uppercase tracking-[0.3em]">
                      {t} <span className="mx-6 text-[color:var(--ember)]">✦</span>
                    </span>
                  ),
                ),
              )}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" ref={revealAbout} className="mx-auto max-w-7xl px-6 py-28">
          <SectionLabel n="01" t="About" />
          <div className="mt-10 grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
            <div data-reveal>
              <h2 className="text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
                An operator who turns intention into <span className="text-[color:var(--ember)]">execution</span>.
              </h2>
              <p className="mt-6 text-[color:var(--muted-2)]">
                I've spent the past years building the muscle for the work executives rely on but
                rarely have time to design: crisp systems, faithful documentation, calm coordination,
                and quiet ownership of the details that make projects land.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <MiniCard icon={ShieldCheck} t="Confidentiality" d="Discretion by default." />
                <MiniCard icon={Compass} t="Clarity" d="Simple beats clever." />
                <MiniCard icon={Rocket} t="Momentum" d="Ship weekly." />
                <MiniCard icon={Brain} t="Curiosity" d="Always upgrading." />
              </div>
            </div>

            <div data-reveal className="relative">
              <div className="glass rounded-3xl p-8">
                <h3 className="text-lg font-semibold text-[color:var(--ember)]">Mission</h3>
                <p className="mt-2 text-lg text-white/90">
                  Help teams simplify operations, deliver successful projects, and build efficient
                  systems through organization, technology, and strategic execution.
                </p>
                <div className="my-8 h-px bg-[color:var(--hairline)]" />
                <h3 className="text-lg font-semibold text-[color:var(--ember)]">Leadership philosophy</h3>
                <p className="mt-2 text-[color:var(--muted-2)]">
                  Lead with clarity, follow through with rigor, and leave every process better than I
                  found it. People do their best work when the system supports them.
                </p>
              </div>

              {/* Timeline */}
              <div className="mt-10">
                <h3 className="text-sm uppercase tracking-[0.25em] text-[color:var(--muted-2)]">Career journey</h3>
                <ol className="mt-6 space-y-6 border-l border-[color:var(--hairline)] pl-6">
                  {[
                    { y: "2026", t: "Project Manager & Executive VA", d: "Multi-project delivery for founders, NGOs and small teams." },
                    { y: "2025", t: "Operations Coordinator", d: "Systems, SOPs, and cross-functional coordination." },
                    { y: "2024", t: "Executive Virtual Assistant", d: "Inbox, calendar and stakeholder communications." },
                    { y: "2023", t: "Foundations", d: "Google Workspace, Microsoft 365, Notion, Trello, Asana." },
                  ].map((s) => (
                    <li key={s.y} className="relative">
                      <span className="absolute -left-[31px] top-1.5 grid h-4 w-4 place-items-center rounded-full bg-[color:var(--ember)] shadow-[0_0_18px_var(--ember)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-black" />
                      </span>
                      <div className="flex items-baseline gap-3">
                        <span className="text-[color:var(--ember)]" style={{ fontFamily: "var(--font-display)" }}>{s.y}</span>
                        <span className="font-medium">{s.t}</span>
                      </div>
                      <p className="mt-1 text-sm text-[color:var(--muted-2)]">{s.d}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="expertise" ref={revealServices} className="mx-auto max-w-7xl px-6 py-28">
          <SectionLabel n="02" t="Professional Expertise" />
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <h2 data-reveal className="max-w-3xl text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
              Services designed to make teams calmer and faster.
            </h2>
            <p data-reveal className="max-w-sm text-[color:var(--muted-2)]">
              A full stack of executive, project and operations capabilities — chosen to remove
              friction from the work you actually care about.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <div
                key={s.t}
                data-reveal
                className={`group relative overflow-hidden rounded-2xl border border-[color:var(--hairline)] bg-[color:var(--card)] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[color:var(--ember)]/70 ${
                  i % 5 === 0 ? "lg:row-span-2" : ""
                }`}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "linear-gradient(135deg, rgba(255,106,0,0.15), transparent 40%)" }}
                />
                <div className="relative flex items-start justify-between">
                  <span className="text-4xl font-black text-white/10" style={{ fontFamily: "var(--font-display)" }}>
                    {s.n}
                  </span>
                  <s.icon className="h-6 w-6 text-[color:var(--ember)]" />
                </div>
                <h3 className="relative mt-6 text-xl font-semibold">{s.t}</h3>
                <p className="relative mt-2 text-sm text-[color:var(--muted-2)]">{s.d}</p>
                <div className="relative mt-6 flex items-center gap-2 text-xs text-[color:var(--ember)] opacity-0 transition-opacity group-hover:opacity-100">
                  Explore <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WHY */}
        <section id="why" ref={revealWhy} className="mx-auto max-w-7xl px-6 py-28">
          <SectionLabel n="03" t="Why Work With Me" />
          <h2 data-reveal className="mt-6 max-w-3xl text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
            Traits that show up on Monday morning — not just on paper.
          </h2>

          <div className="mt-16 space-y-10">
            {values.map((v, i) => (
              <div
                key={v.t}
                data-reveal
                className={`grid items-center gap-6 sm:grid-cols-[80px_1fr_1fr] ${i % 2 === 1 ? "sm:[&>*:nth-child(2)]:order-3" : ""}`}
              >
                <div className="grid h-16 w-16 place-items-center rounded-2xl border border-[color:var(--hairline)] bg-[color:var(--card)] text-[color:var(--ember)]">
                  <v.icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-[color:var(--muted-2)]">
                    0{i + 1}
                  </div>
                  <h3 className="mt-1 text-2xl font-semibold">{v.t}</h3>
                </div>
                <p className="text-[color:var(--muted-2)]">{v.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" ref={revealProjects} className="relative overflow-hidden py-28">
          <div className="mx-auto max-w-7xl px-6">
            <SectionLabel n="04" t="Featured Projects" />
            <h2 data-reveal className="mt-6 max-w-3xl text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
              Selected work across NGOs, startups and executive teams.
            </h2>
          </div>

          <div className="mx-auto mt-20 max-w-7xl space-y-24 px-6">
            {projects.map((p, i) => (
              <article
                key={p.title}
                data-reveal
                className="group grid gap-10 lg:grid-cols-2 lg:items-center"
              >
                <div className={`relative aspect-[4/3] overflow-hidden rounded-3xl border border-[color:var(--hairline)] bg-[color:var(--card)] ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <ProjectVisual index={i} />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: "radial-gradient(closest-side, rgba(255,106,0,0.18), transparent 70%)" }}
                  />
                </div>

                <div>
                  <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--ember)]">{p.tag}</div>
                  <h3 className="mt-3 text-3xl font-bold sm:text-4xl">{p.title}</h3>
                  <p className="mt-4 text-[color:var(--muted-2)]">{p.overview}</p>

                  <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                    <Field k="Objectives" v={p.objectives} />
                    <Field k="Challenges" v={p.challenges} />
                    <Field k="Solution" v={p.solution} />
                    <Field k="Outcome" v={p.outcome} />
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tools.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[color:var(--hairline)] bg-white/[0.02] px-3 py-1 text-xs text-white/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8">
                    <MagneticButton href="#contact" variant="ghost">
                      View case study <ArrowUpRight className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" ref={revealSkills} className="mx-auto max-w-7xl px-6 py-28">
          <SectionLabel n="05" t="Skills" />
          <h2 data-reveal className="mt-6 max-w-3xl text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
            The tools and disciplines behind the outcomes.
          </h2>
          <div className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {skills.map((s) => (
              <SkillRing key={s.t} label={s.t} value={s.v} />
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certs" ref={revealCerts} className="mx-auto max-w-7xl px-6 py-28">
          <SectionLabel n="06" t="Certifications & Learning" />
          <h2 data-reveal className="mt-6 max-w-3xl text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
            Continuous professional development.
          </h2>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {certifications.map((c, i) => (
              <div
                key={c.t + i}
                data-reveal
                className="group flex items-start gap-6 rounded-2xl border border-[color:var(--hairline)] bg-[color:var(--card)] p-6 transition-colors hover:border-[color:var(--ember)]/60"
              >
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-[color:var(--ember)]/10 text-[color:var(--ember)]">
                  <Award className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold">{c.t}</h3>
                    <span className="text-sm text-[color:var(--ember)]" style={{ fontFamily: "var(--font-display)" }}>{c.y}</span>
                  </div>
                  <p className="mt-1 text-sm text-[color:var(--muted-2)]">{c.by}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" ref={revealTest} className="mx-auto max-w-7xl px-6 py-28">
          <SectionLabel n="07" t="Testimonials" />
          <h2 data-reveal className="mt-6 max-w-3xl text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
            What collaborators say.
          </h2>
          <TestimonialSlider items={testimonials} />
        </section>

        {/* BLOG */}
        <section id="blog" ref={revealBlog} className="mx-auto max-w-7xl px-6 py-28">
          <SectionLabel n="08" t="Insights" />
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <h2 data-reveal className="max-w-3xl text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
              Notes on operations, leadership and AI.
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <article
                key={p.t}
                data-reveal
                className="group flex h-full flex-col rounded-2xl border border-[color:var(--hairline)] bg-[color:var(--card)] p-6 transition-all hover:-translate-y-1 hover:border-[color:var(--ember)]/70"
              >
                <BookOpen className="h-5 w-5 text-[color:var(--ember)]" />
                <h3 className="mt-4 text-xl font-semibold">{p.t}</h3>
                <p className="mt-2 flex-1 text-sm text-[color:var(--muted-2)]">{p.c}</p>
                <div className="mt-6 flex items-center gap-2 text-sm text-[color:var(--ember)] opacity-0 transition-opacity group-hover:opacity-100">
                  Read <ArrowUpRight className="h-4 w-4" />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* RESUME */}
        <section id="resume" ref={revealResume} className="mx-auto max-w-7xl px-6 py-28">
          <SectionLabel n="09" t="Resume" />
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div data-reveal>
              <h2 className="text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
                A snapshot of experience, skills and achievements.
              </h2>
              <p className="mt-6 text-[color:var(--muted-2)]">
                Download the full resume, or scan the interactive summary. Every line here is backed
                by delivered work and verifiable outcomes.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <MagneticButton href="#contact">
                  <Download className="h-4 w-4" /> Download Resume
                </MagneticButton>
                <MagneticButton href="#contact" variant="ghost">
                  Request references <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>

            <div data-reveal className="glass rounded-3xl p-8">
              <ResumeBlock title="Experience" items={[
                "Project Manager & Executive VA — multi-client (2026)",
                "Operations Coordinator — NGO & startups (2025)",
                "Executive Virtual Assistant — founders & consultants (2024)",
              ]} />
              <ResumeBlock title="Education" items={["BSc — completed", "Continuous professional development"]} />
              <ResumeBlock title="Certifications" items={certifications.slice(0, 5).map((c) => c.t)} />
              <ResumeBlock title="Core skills" items={["Project management", "Executive support", "Operations", "Notion / Asana / Trello / Jira", "AI productivity"]} />
              <ResumeBlock title="Achievements" items={[
                "Delivered 40+ projects across NGOs, startups and executives",
                "Reduced onboarding time from 2 days to 15 minutes with automation",
                "Reclaimed 12+ deep-work hours weekly for a founder",
              ]} />
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" ref={revealContact} className="relative overflow-hidden py-32">
          <div
            aria-hidden
            className="absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(60% 50% at 50% 40%, rgba(255,106,0,0.18), transparent 70%)",
            }}
          />
          <div className="relative mx-auto max-w-5xl px-6 text-center">
            <SectionLabel n="10" t="Contact" center />
            <h2 data-reveal className="mt-6 text-balance text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
              Let's build something <span className="text-[color:var(--ember)]">meaningful</span> together.
            </h2>
            <p data-reveal className="mx-auto mt-6 max-w-2xl text-[color:var(--muted-2)]">
              Whether you need a project delivered, an executive supported, or an operation quietly
              transformed — I'd love to hear about it.
            </p>
            <div data-reveal className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <MagneticButton href="mailto:favour.alozie@example.com">
                <Mail className="h-4 w-4" /> Email me
              </MagneticButton>
              <MagneticButton href="#" variant="ghost">
                <Calendar className="h-4 w-4" /> Schedule a meeting
              </MagneticButton>
              <MagneticButton href="#" variant="ghost">
                <Download className="h-4 w-4" /> Download CV
              </MagneticButton>
              <MagneticButton
                href="https://www.linkedin.com/in/favour-nkumeh-750a85339"
                variant="ghost"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </MagneticButton>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

/* -------------------- small components -------------------- */

function Nav() {
  const [open, setOpen] = useState(false);
  const items = [
    ["About", "#about"],
    ["Expertise", "#expertise"],
    ["Projects", "#projects"],
    ["Skills", "#skills"],
    ["Insights", "#blog"],
    ["Contact", "#contact"],
  ];
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[color:var(--hairline)] bg-black/40 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[color:var(--ember)] text-black">
            <span className="text-sm font-black" style={{ fontFamily: "var(--font-display)" }}>N</span>
          </span>
          <span className="text-sm font-semibold tracking-tight">Nkumeh Favour Alozie</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {items.map(([l, h]) => (
            <a key={l} href={h} className="text-sm text-[color:var(--muted-2)] transition-colors hover:text-white">
              {l}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden rounded-full border border-[color:var(--hairline)] px-4 py-2 text-sm transition-colors hover:border-[color:var(--ember)] hover:text-[color:var(--ember)] md:inline-flex"
        >
          Hire me
        </a>
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden rounded-md border border-[color:var(--hairline)] p-2"
        >
          <span className="block h-0.5 w-5 bg-white" />
          <span className="mt-1 block h-0.5 w-5 bg-white" />
        </button>
      </div>
      {open && (
        <div className="border-t border-[color:var(--hairline)] bg-black/80 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-4">
            {items.map(([l, h]) => (
              <a
                key={l}
                href={h}
                onClick={() => setOpen(false)}
                className="text-base text-white/90"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function SectionLabel({ n, t, center = false }: { n: string; t: string; center?: boolean }) {
  return (
    <div
      data-reveal
      className={`flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-[color:var(--muted-2)] ${center ? "justify-center" : ""}`}
    >
      <span className="text-[color:var(--ember)]">{n}</span>
      <span className="h-px w-10 bg-[color:var(--hairline)]" />
      <span>{t}</span>
    </div>
  );
}

function Stat({ n, suffix, l }: { n: number; suffix?: string; l: string }) {
  return (
    <div>
      <div className="text-4xl font-black text-white" style={{ fontFamily: "var(--font-display)" }}>
        <Counter to={n} suffix={suffix} />
      </div>
      <div className="mt-1 text-xs uppercase tracking-[0.2em] text-[color:var(--muted-2)]">{l}</div>
    </div>
  );
}

function MiniCard({ icon: Icon, t, d }: { icon: any; t: string; d: string }) {
  return (
    <div className="rounded-2xl border border-[color:var(--hairline)] bg-[color:var(--card)] p-4">
      <Icon className="h-5 w-5 text-[color:var(--ember)]" />
      <div className="mt-3 text-sm font-semibold">{t}</div>
      <div className="text-xs text-[color:var(--muted-2)]">{d}</div>
    </div>
  );
}

function Field({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.25em] text-[color:var(--ember)]">{k}</dt>
      <dd className="mt-1 text-sm text-white/85">{v}</dd>
    </div>
  );
}

function ProjectVisual({ index }: { index: number }) {
  const hue = 24;
  return (
    <div className="relative h-full w-full">
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, hsl(${hue} 90% 12%), hsl(${hue} 90% 4%))`,
        }}
      />
      <div className="absolute inset-0 grid-bg opacity-40" />
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={`g${index}`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#FF6A00" stopOpacity="0.9" />
            <stop offset="1" stopColor="#FF8A00" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {index % 3 === 0 && (
          <>
            <rect x="40" y="60" width="140" height="80" rx="10" fill={`url(#g${index})`} opacity="0.7" />
            <rect x="40" y="160" width="90" height="14" rx="4" fill="#fff" opacity="0.15" />
            <rect x="40" y="184" width="140" height="10" rx="4" fill="#fff" opacity="0.1" />
            <rect x="220" y="60" width="140" height="180" rx="12" fill="#fff" opacity="0.05" />
            <circle cx="290" cy="150" r="52" stroke="#FF6A00" strokeWidth="6" fill="none" strokeDasharray="220" strokeDashoffset="60" />
          </>
        )}
        {index % 3 === 1 && (
          <>
            <path d="M20 240 L80 180 L140 210 L200 130 L260 160 L320 90 L380 120" stroke={`url(#g${index})`} strokeWidth="4" fill="none" />
            <path d="M20 260 L380 260" stroke="#fff" strokeOpacity="0.1" />
            {[80,140,200,260,320,380].map((x,i)=>(<circle key={i} cx={x} cy={[180,210,130,160,90,120][i]} r="5" fill="#FF6A00"/>))}
          </>
        )}
        {index % 3 === 2 && (
          <>
            {Array.from({ length: 6 }).map((_, r) =>
              Array.from({ length: 8 }).map((_, c) => (
                <rect
                  key={`${r}-${c}`}
                  x={30 + c * 44}
                  y={40 + r * 36}
                  width="36"
                  height="28"
                  rx="4"
                  fill={(r + c) % 5 === 0 ? "#FF6A00" : "#fff"}
                  fillOpacity={(r + c) % 5 === 0 ? 0.9 : 0.06}
                />
              )),
            )}
          </>
        )}
      </svg>
    </div>
  );
}

function SkillRing({ label, value }: { label: string; value: number }) {
  const ref = useRef<SVGCircleElement | null>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.isIntersecting) {
          setVal(value);
          io.disconnect();
        }
      });
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  const r = 42;
  const c = 2 * Math.PI * r;
  const off = c - (val / 100) * c;
  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative h-28 w-28">
        <svg className="h-28 w-28 -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={r} stroke="rgba(255,255,255,0.08)" strokeWidth="6" fill="none" />
          <circle
            ref={ref}
            cx="50"
            cy="50"
            r={r}
            stroke="url(#ring)"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={off}
            style={{ transition: "stroke-dashoffset 1.6s cubic-bezier(.16,1,.3,1)" }}
          />
          <defs>
            <linearGradient id="ring" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#FF6A00" />
              <stop offset="1" stopColor="#FF8A00" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 grid place-items-center text-lg font-semibold">
          {val}%
        </div>
      </div>
      <div className="mt-3 text-sm text-white/85">{label}</div>
    </div>
  );
}

function TestimonialSlider({ items }: { items: { q: string; n: string; r: string }[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % items.length), 6000);
    return () => clearInterval(id);
  }, [items.length]);
  const t = items[i];
  return (
    <div className="relative mt-14">
      <div className="glass overflow-hidden rounded-3xl p-10 sm:p-14">
        <Quote className="h-8 w-8 text-[color:var(--ember)]" />
        <p key={i} className="mt-6 animate-reveal-up text-balance text-2xl leading-snug text-white sm:text-3xl">
          "{t.q}"
        </p>
        <div className="mt-8 flex items-center justify-between">
          <div>
            <div className="font-semibold">{t.n}</div>
            <div className="text-sm text-[color:var(--muted-2)]">{t.r}</div>
          </div>
          <div className="flex gap-2">
            {items.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Testimonial ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === i ? "w-8 bg-[color:var(--ember)]" : "w-3 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ResumeBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mb-6 last:mb-0">
      <h3 className="text-xs uppercase tracking-[0.25em] text-[color:var(--ember)]">{title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-white/85">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[color:var(--ember)]" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Footer() {
  return (
    <footer className="hairline-t relative mt-10">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[color:var(--ember)] text-black">
              <span className="text-sm font-black" style={{ fontFamily: "var(--font-display)" }}>N</span>
            </span>
            <span className="font-semibold">Nkumeh Favour Alozie</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-[color:var(--muted-2)]">
            Project Manager • Executive Virtual Assistant • Operations Coordinator • AI & Automation
            Enthusiast.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted-2)]">Navigate</div>
          <ul className="mt-4 space-y-2 text-sm">
            {["About","Expertise","Projects","Skills","Insights","Contact"].map((l) => (
              <li key={l}><a className="hover:text-[color:var(--ember)]" href={`#${l.toLowerCase()}`}>{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted-2)]">Contact</div>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-[color:var(--ember)]" /> favour.alozie@example.com</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-[color:var(--ember)]" /> Available on request</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[color:var(--ember)]" /> Nigeria — Remote worldwide</li>
            <li className="flex items-center gap-2"><Linkedin className="h-4 w-4 text-[color:var(--ember)]" />
              <a className="hover:text-[color:var(--ember)]" href="https://www.linkedin.com/in/favour-nkumeh-750a85339">LinkedIn Profile</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="hairline-t">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-[color:var(--muted-2)] sm:flex-row">
          <div>© {new Date().getFullYear()} Nkumeh Favour Alozie. All rights reserved.</div>
          <div>Designed & built with care.</div>
        </div>
      </div>
    </footer>
  );
}
