import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  defaultPortfolio,
  mergePortfolio,
  type InsightItem,
  type PortfolioContent,
  type ProjectCaseStudy,
} from "@/data/merge";
import { submitContactEnquiry } from "@/functions/contact";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  Compass,
  Download,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  Laptop,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Printer,
  Send,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  Compass,
  Download,
  Eye,
  FileText,
  GraduationCap,
  Laptop,
  Lightbulb,
  Mail,
  MapPin,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  Workflow,
};

function Icon({ name, className }: { name: string; className?: string }) {
  const Component = iconMap[name] ?? Briefcase;
  return <Component className={className} />;
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: defaultPortfolio.meta.title },
      { name: "description", content: defaultPortfolio.meta.description },
      { property: "og:title", content: defaultPortfolio.meta.ogTitle },
      { property: "og:description", content: defaultPortfolio.meta.ogDescription },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/alozie.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/alozie.png" },
    ],
  }),
  component: PortfolioRoute,
});

function PortfolioRoute() {
  const { data } = useQuery({
    queryKey: ["site_content", "portfolio"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_content")
        .select("data")
        .eq("key", "portfolio")
        .maybeSingle();
      if (error) throw error;
      return mergePortfolio(defaultPortfolio, data?.data ?? {});
    },
    initialData: defaultPortfolio,
    staleTime: 30_000,
  });
  return <Portfolio c={data} />;
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3">
        <span className={`h-px w-8 ${dark ? "bg-[#C9A227]" : "bg-[#0F766E]"}`} />
        <span
          className={`text-xs font-semibold uppercase tracking-[0.22em] ${
            dark ? "text-[#C9A227]" : "text-[#0F766E]"
          }`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={`mt-3 text-3xl font-bold tracking-tight sm:text-4xl ${
          dark ? "text-white" : "text-[#0F172A]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

function Portfolio({ c }: { c: PortfolioContent }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [selectedInsight, setSelectedInsight] = useState<InsightItem | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [activeInsightCategory, setActiveInsightCategory] = useState("All");

  // Contact form state
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactOrg, setContactOrg] = useState("");
  const [enquiryType, setEnquiryType] = useState(c.contact.enquiryTypes[0] ?? "Business Development");
  const [contactMessage, setContactMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const filteredInsights =
    activeInsightCategory === "All"
      ? c.insights.items
      : c.insights.items.filter((item) => item.category === activeInsightCategory);

  const handleCvAction = () => {
    if (c.contact.resumeUrl) {
      window.open(c.contact.resumeUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setCvModalOpen(true);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);
    setSubmitting(true);
    try {
      await submitContactEnquiry({
        data: {
          name: contactName,
          email: contactEmail,
          organisation: contactOrg,
          enquiryType,
          message: contactMessage,
        },
      });
      setSubmitStatus({
        type: "success",
        text: "Thank you — your enquiry has been received. I will review it and respond shortly.",
      });
      setContactName("");
      setContactEmail("");
      setContactOrg("");
      setContactMessage("");
    } catch (err: any) {
      setSubmitStatus({
        type: "error",
        text: err?.message || "Unable to submit your enquiry right now. Please try again or reach out via LinkedIn.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#home" className="flex items-center gap-3 min-w-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B132B] text-xs font-bold tracking-wider text-[#C9A227]">
              FA
            </span>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold text-[#0F172A]">Favour Alozie Nkumeh</div>
              <div className="hidden text-[11px] font-medium tracking-wider text-[#0F766E] sm:block">
                THINK. SOLVE. DELIVER.
              </div>
            </div>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-6 text-sm font-medium text-slate-600 lg:flex">
            {c.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap transition-colors hover:text-[#0B132B]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="#contact"
              className="hidden whitespace-nowrap rounded-lg bg-[#0B132B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#162038] sm:inline-flex"
            >
              Let's Work Together
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Tablet & Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-5 py-4 lg:hidden">
            <nav className="grid grid-cols-2 gap-2 text-sm font-medium text-slate-700">
              {c.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 transition-colors hover:bg-slate-100"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 flex gap-2 border-t border-slate-100 pt-3">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 rounded-lg bg-[#0B132B] px-4 py-2.5 text-center text-xs font-semibold text-white"
              >
                Let's Work Together
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleCvAction();
                }}
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-[#0F172A]"
              >
                Download My CV
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 1. HERO SECTION */}
      <section id="home" className="bg-[#0B132B] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.25fr_0.75fr] lg:py-24">
          <div className="animate-fade-in">
            {c.hero.badge && (
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C9A227]/35 bg-[#162038] px-3.5 py-1.5 text-xs font-medium text-[#E5C158]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C9A227]" />
                {c.hero.badge}
              </div>
            )}

            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
              {c.hero.headline}
            </h1>

            <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {c.hero.supportingStatement.split("\n\n").map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 inline-flex items-center gap-3 border-l-2 border-[#C9A227] pl-4">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#E5C158]">
                {c.hero.philosophy}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={c.hero.ctaPrimary.href}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C9A227] px-5 py-3 text-sm font-semibold text-[#0B132B] transition-colors hover:bg-[#D8B23A]"
              >
                {c.hero.ctaPrimary.label}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={c.hero.ctaSecondary.href}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#C9A227] hover:bg-white/10"
              >
                {c.hero.ctaSecondary.label}
              </a>
              <button
                type="button"
                onClick={handleCvAction}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-white/50 hover:text-white"
              >
                <Download className="h-4 w-4" />
                {c.hero.ctaTertiary.label}
              </button>
            </div>
          </div>

          {/* Portrait Card */}
          <div className="mx-auto w-full max-w-sm lg:ml-auto">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#162038] shadow-2xl">
              <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#111936]">
                <img
                  src={c.hero.portraitUrl}
                  alt={c.hero.portraitAlt}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="border-t border-white/10 px-5 py-4">
                <div className="text-sm font-bold text-white">Favour Alozie Nkumeh</div>
                <div className="mt-0.5 text-xs text-slate-300">
                  Business Development & Operations Professional
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT ME */}
      <section id="about" className="border-b border-slate-200 bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <SectionHeading eyebrow="01 — About Me" title={c.about.heading} />
            <p className="mt-6 text-lg font-medium leading-relaxed text-[#0F172A]">{c.about.lead}</p>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
              {c.about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-[#0F766E]">
                Who I Partner With
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Supporting leaders and teams across commercial, operational, and programme environments.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {c.about.audiences.map((aud) => (
                  <span
                    key={aud}
                    className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A]"
                  >
                    {aud}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-[#0F766E]/20 bg-[#0F766E]/5 p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                Engagement Scope
              </div>
              <p className="mt-1 text-sm text-slate-700">{c.about.availabilityNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE PROFESSIONAL SERVICES */}
      <section id="expertise" className="border-b border-slate-200 bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="02 — Core Expertise"
            title={c.services.heading}
            subtitle={c.services.subheading}
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {c.services.categories.map((cat) => (
              <article
                key={cat.code}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B132B] text-[#C9A227]">
                      <Icon name={cat.icon} className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-slate-400">{cat.code}</span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-[#0F172A]">{cat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0F766E] font-medium">{cat.value}</p>

                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROFESSIONAL EXPERIENCE & CAREER TIMELINE */}
      <section id="experience" className="border-b border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="03 — Experience"
            title={c.experience.heading}
            subtitle={c.experience.subheading}
          />
          <p className="mt-3 text-xs text-slate-500">{c.experience.note}</p>

          <div className="mt-10 space-y-6">
            {c.experience.items.map((exp, idx) => (
              <div
                key={`${exp.organisation}-${idx}`}
                className="relative rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl font-bold text-[#0F172A]">{exp.role}</h3>
                      {exp.recognition && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#C9A227]/15 px-3 py-0.5 text-xs font-semibold text-[#947110]">
                          <Award className="h-3.5 w-3.5" />
                          {exp.recognition}
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#0F766E]">
                      {exp.organisation} · <span className="font-normal text-slate-500">{exp.location}</span>
                    </div>
                  </div>

                  <span className="rounded-md border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
                    {exp.period || "Verified Role"}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700">{exp.summary}</p>

                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-slate-600">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B132B]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SELECTED PROJECTS & PROFESSIONAL CONTRIBUTIONS */}
      <section id="projects" className="border-b border-slate-200 bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="04 — Selected Projects"
            title={c.projects.heading}
            subtitle={c.projects.subheading}
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {c.projects.items.map((proj) => (
              <article
                key={proj.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0B132B]/40 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#0F766E]/10 px-2.5 py-1 text-xs font-semibold text-[#0F766E]">
                      {proj.category}
                    </span>
                    <span className="text-xs font-medium text-slate-500">{proj.organisation}</span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[#0F172A]">{proj.engagement}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{proj.context}</p>

                  <div className="mt-4 border-t border-slate-100 pt-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Outcome / Lesson
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700">{proj.outcomes}</p>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tools.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(proj)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B132B] hover:text-[#0F766E]"
                  >
                    Read Case Study
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LEADERSHIP, INITIATIVE & COMMUNITY IMPACT */}
      <section id="leadership" className="bg-[#0B132B] py-20 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="05 — Leadership & Impact"
            title={c.leadership.heading}
            subtitle={c.leadership.subheading}
            dark
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {c.leadership.items.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/15 bg-[#162038] p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
                    {item.organisation} · {item.period}
                  </span>
                  {item.badge && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C9A227]/20 px-3 py-1 text-xs font-semibold text-[#E5C158]">
                      <Award className="h-3.5 w-3.5" />
                      {item.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>

                <ul className="mt-5 space-y-2.5">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A227]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SKILLS & PROFESSIONAL COMPETENCIES */}
      <section id="skills" className="border-b border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="06 — Competencies"
            title={c.skills.heading}
            subtitle={c.skills.subheading}
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {c.skills.categories.map((cat) => (
              <div
                key={cat.title}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B132B] text-[#C9A227]">
                    <Icon name={cat.icon} className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A]">{cat.title}</h3>
                    {cat.note && <p className="text-[11px] text-slate-500">{cat.note}</p>}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. EDUCATION & PROFESSIONAL DEVELOPMENT */}
      <section id="education" className="border-b border-slate-200 bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="07 — Education & Development"
            title={c.education.heading}
            subtitle={c.education.subheading}
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {c.education.items.map((edu) => (
              <div
                key={edu.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                        edu.status === "Completed"
                          ? "bg-[#0F766E]/10 text-[#0F766E]"
                          : edu.status === "In Progress"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {edu.status}
                    </span>
                    <span className="text-xs font-medium text-slate-500">{edu.period}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-[#0F172A]">{edu.title}</h3>
                  <div className="mt-1 text-sm font-medium text-[#0F766E]">{edu.institution}</div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{edu.details}</p>
                </div>

                {edu.certificateUrl && (
                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <a
                      href={edu.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B132B] hover:text-[#0F766E]"
                    >
                      View Supporting Certificate
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PROFESSIONAL VALUES */}
      <section id="values" className="border-b border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="08 — Professional Values"
            title={c.values.heading}
            subtitle={c.values.subheading}
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.values.items.map((val) => (
              <div
                key={val.title}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5"
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F766E]/10 text-[#0F766E]">
                  <Icon name={val.icon} className="h-4 w-4" />
                </div>
                <h3 className="mt-3.5 text-base font-bold text-[#0F172A]">{val.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. THOUGHT LEADERSHIP & INSIGHTS */}
      <section id="insights" className="border-b border-slate-200 bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="09 — Insights"
              title={c.insights.heading}
              subtitle={c.insights.subheading}
            />
            <a
              href={c.insights.linkedinProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0B132B]"
            >
              <Linkedin className="h-4 w-4 text-[#0B132B]" />
              Connect on LinkedIn
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {c.insights.categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveInsightCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  activeInsightCategory === cat
                    ? "bg-[#0B132B] text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-slate-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredInsights.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
              No articles published in "{activeInsightCategory}" yet.
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {filteredInsights.map((post) => (
                <article
                  key={post.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                      {post.category}
                    </span>
                    <h3 className="mt-2.5 text-lg font-bold text-[#0F172A]">{post.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedInsight(post)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B132B] hover:text-[#0F766E]"
                    >
                      Read Note
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    {post.linkedinUrl && (
                      <a
                        href={post.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0B132B]"
                      >
                        LinkedIn
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 11. TESTIMONIALS & RECOGNITION */}
      <section id="recognition" className="border-b border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="10 — Recognition & Recommendations"
            title={c.recognition.heading}
            subtitle={c.recognition.subheading}
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {c.recognition.items.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#C9A227]/40 bg-[#0B132B] p-7 text-white"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C9A227]/20 px-3 py-1 text-xs font-semibold text-[#E5C158]">
                    <Award className="h-3.5 w-3.5" />
                    {item.type} · {item.year}
                  </span>
                  {item.verified && (
                    <span className="text-xs font-medium text-slate-300">Verified Recognition</span>
                  )}
                </div>
                <h3 className="mt-4 text-xl font-bold text-white">{item.title}</h3>
                <div className="mt-1 text-sm font-medium text-[#E5C158]">{item.issuer}</div>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">{item.quote}</p>
              </div>
            ))}

            <div className="flex flex-col justify-center rounded-2xl border border-dashed border-slate-300 bg-[#F8FAFC] p-7">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                Colleague & Client Recommendations
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Genuine recommendations from clients, supervisors, and colleagues are published here once explicit permission is confirmed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 12. CONTACT & PROFESSIONAL ENGAGEMENT */}
      <section id="contact" className="bg-[#0B132B] py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionHeading
              eyebrow="11 — Contact & Engagement"
              title={c.contact.heading}
              subtitle={c.contact.subheading}
              dark
            />

            <div className="mt-8 space-y-4 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A227]" />
                <span>{c.contact.location}</span>
              </div>

              {c.contact.email && (
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#C9A227]" />
                  <a href={`mailto:${c.contact.email}`} className="hover:text-white underline">
                    {c.contact.email}
                  </a>
                </div>
              )}

              <div className="flex items-center gap-3">
                <Linkedin className="h-4 w-4 shrink-0 text-[#C9A227]" />
                <a
                  href={c.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline"
                >
                  linkedin.com/in/favour-nkumeh-750a85339
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCvAction}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C9A227] px-5 py-3 text-sm font-semibold text-[#0B132B] transition-colors hover:bg-[#D8B23A]"
              >
                <Download className="h-4 w-4" />
                Download My CV
              </button>

              <a
                href={c.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#C9A227]"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn Profile
              </a>

              {c.contact.scheduleUrl && (
                <a
                  href={c.contact.scheduleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#C9A227]"
                >
                  <Calendar className="h-4 w-4" />
                  Book a Meeting
                </a>
              )}
            </div>
          </div>

          {/* Interactive Contact Form */}
          <form
            onSubmit={handleContactSubmit}
            className="rounded-2xl border border-white/15 bg-[#162038] p-6 sm:p-8"
          >
            <h3 className="text-lg font-bold text-white">Send an Enquiry</h3>
            <p className="mt-1 text-xs text-slate-300">
              Select the area you need support with and share brief details.
            </p>

            <div className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-medium text-slate-300">Full Name *</span>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B132B] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#C9A227] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-slate-300">Email Address *</span>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B132B] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#C9A227] focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-medium text-slate-300">Organisation (Optional)</span>
                  <input
                    type="text"
                    value={contactOrg}
                    onChange={(e) => setContactOrg(e.target.value)}
                    placeholder="Company or team"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B132B] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#C9A227] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-slate-300">Enquiry Type *</span>
                  <select
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B132B] px-3.5 py-2.5 text-sm text-white focus:border-[#C9A227] focus:outline-none"
                  >
                    {c.contact.enquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="text-xs font-medium text-slate-300">Message *</span>
                <textarea
                  required
                  rows={4}
                  minLength={10}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Share your business priority, project scope, or role details..."
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B132B] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#C9A227] focus:outline-none"
                />
              </label>

              {submitStatus && (
                <div
                  role="status"
                  className={`rounded-lg border px-4 py-3 text-xs leading-relaxed ${
                    submitStatus.type === "success"
                      ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                      : "border-red-400/40 bg-red-500/10 text-red-200"
                  }`}
                >
                  {submitStatus.text}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C9A227] px-5 py-3 text-sm font-semibold text-[#0B132B] transition-colors hover:bg-[#D8B23A] disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {submitting ? "Sending Enquiry…" : "Submit Enquiry"}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#080E20] py-10 text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <div className="text-sm font-bold text-white">{c.footer.name}</div>
            <div className="mt-0.5 text-xs text-slate-400">{c.footer.positioning}</div>
            <div className="mt-1 text-[11px] font-semibold tracking-[0.22em] text-[#C9A227]">
              {c.footer.philosophy}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs">
            {c.nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* CASE STUDY MODAL */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-md bg-[#0F766E]/10 px-2.5 py-1 text-xs font-semibold text-[#0F766E]">
                  {selectedProject.category} · {selectedProject.organisation}
                </span>
                <h3 id="case-study-title" className="mt-3 text-2xl font-bold text-[#0F172A]">
                  {selectedProject.engagement}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:text-[#0F172A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Business / Organisational Context
                </div>
                <p className="mt-1">{selectedProject.context}</p>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Challenge / Objective
                </div>
                <p className="mt-1">{selectedProject.challenge}</p>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  My Responsibility
                </div>
                <p className="mt-1">{selectedProject.responsibility}</p>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Actions & Approach
                </div>
                <ul className="mt-2 space-y-1.5">
                  {selectedProject.actions.map((a) => (
                    <li key={a} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-[#0F766E]/20 bg-[#0F766E]/5 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                  Outcomes & Lessons
                </div>
                <p className="mt-1 text-[#0F172A]">{selectedProject.outcomes}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* INSIGHT READER MODAL */}
      {selectedInsight && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="insight-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedInsight(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                  {selectedInsight.category}
                </span>
                <h3 id="insight-title" className="mt-2 text-2xl font-bold text-[#0F172A]">
                  {selectedInsight.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInsight(null)}
                aria-label="Close insight"
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:text-[#0F172A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-5 text-base leading-relaxed text-slate-700">{selectedInsight.body}</p>
            {selectedInsight.linkedinUrl && (
              <div className="mt-6 border-t border-slate-100 pt-4">
                <a
                  href={selectedInsight.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B132B] hover:text-[#0F766E]"
                >
                  View on LinkedIn
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PRINTABLE CV MODAL (when no external PDF URL is set in Admin) */}
      {cvModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setCvModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h3 id="cv-modal-title" className="text-2xl font-bold text-[#0F172A]">
                  Favour Alozie Nkumeh — Curriculum Vitae
                </h3>
                <p className="mt-1 text-sm text-[#0F766E]">
                  Business Development & Operations Professional · Think. Solve. Deliver.
                </p>
              </div>
              <div className="flex items-center gap-2 no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B132B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#162038]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={() => setCvModalOpen(false)}
                  aria-label="Close CV preview"
                  className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:text-[#0F172A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-6 text-sm text-slate-700">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Profile</h4>
                <p className="mt-1.5 leading-relaxed">{c.about.lead}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Verified Experience
                </h4>
                <div className="mt-2 space-y-3">
                  {c.experience.items.map((exp, i) => (
                    <div key={i} className="rounded-lg border border-slate-200 p-3.5">
                      <div className="flex flex-wrap justify-between gap-2 font-semibold text-[#0F172A]">
                        <span>
                          {exp.role} — {exp.organisation}
                        </span>
                        {exp.period && <span className="text-xs text-slate-500">{exp.period}</span>}
                      </div>
                      <p className="mt-1 text-xs text-slate-600">{exp.summary}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Core Competencies
                </h4>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {c.skills.categories.map((cat) => (
                    <div key={cat.title} className="rounded-lg bg-slate-50 p-3">
                      <div className="text-xs font-bold text-[#0F172A]">{cat.title}</div>
                      <div className="mt-1 text-xs text-slate-600">{cat.items.join(" · ")}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
