import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import alozieAsset from "@/assets/alozie.png.asset.json";
import { supabase } from "@/integrations/supabase/client";
import { defaultPortfolio, mergePortfolio, type PortfolioContent } from "@/data/merge";
import {
  ArrowUpRight, ArrowRight, Download, Mail, Phone, Linkedin, MapPin, Calendar,
  Sparkles, Target, Users, Workflow, FileText, BarChart3, Briefcase, MessageSquare,
  Database, Search, Chrome, FileSpreadsheet, Headphones, BookOpen, Award,
  CheckCircle2, Quote, Compass, Layers, Zap, ShieldCheck, Brain, Rocket, Star,
  Settings, type LucideIcon,
} from "lucide-react";

const portrait = alozieAsset.url;
const OG_IMAGE =
  "https://id-preview--949dc3cf-3898-498d-abe4-8031334f1686.lovable.app" + portrait;

const iconMap: Record<string, LucideIcon> = {
  ArrowUpRight, ArrowRight, Download, Mail, Phone, Linkedin, MapPin, Calendar,
  Sparkles, Target, Users, Workflow, FileText, BarChart3, Briefcase, MessageSquare,
  Database, Search, Chrome, FileSpreadsheet, Headphones, BookOpen, Award,
  CheckCircle2, Quote, Compass, Layers, Zap, ShieldCheck, Brain, Rocket, Star,
};
const Icon = ({ name, className }: { name: string; className?: string }) => {
  const C = iconMap[name] ?? Sparkles;
  return <C className={className} />;
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: defaultPortfolio.meta.title },
      { name: "description", content: defaultPortfolio.meta.description },
      { property: "og:title", content: defaultPortfolio.meta.ogTitle },
      { property: "og:description", content: defaultPortfolio.meta.ogDescription },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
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
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function MagneticButton({
  children, href, variant = "primary", onClick,
}: { children: React.ReactNode; href?: string; variant?: "primary" | "ghost"; onClick?: () => void }) {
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
    const onLeave = () => { el.style.transform = "translate(0,0)"; };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => { el.removeEventListener("mousemove", onMove); el.removeEventListener("mouseleave", onLeave); };
  }, []);
  const base = "group relative inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-colors duration-300 will-change-transform";
  const styles = variant === "primary"
    ? "bg-[color:var(--ember)] text-black hover:bg-[color:var(--ember-hi)]"
    : "border border-[color:var(--hairline)] text-white hover:border-[color:var(--ember)]";
  return <a ref={ref} href={href} onClick={onClick} className={`${base} ${styles}`}>{children}</a>;
}

/* -------------------- main -------------------- */

function Portfolio({ c }: { c: PortfolioContent }) {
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
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 opacity-60"
        style={{ background: "radial-gradient(600px circle at var(--mx,50%) var(--my,20%), rgba(255,106,0,0.10), transparent 60%)" }} />

      <Nav items={c.nav} />

      <main className="relative z-10">
        {/* HERO */}
        <section ref={revealHero} className="relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
          <div aria-hidden className="absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full blur-3xl animate-ember-pulse"
            style={{ background: "radial-gradient(closest-side, rgba(255,106,0,0.35), transparent)" }} />
          <div aria-hidden className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full blur-3xl animate-float-y"
            style={{ background: "radial-gradient(closest-side, rgba(255,138,0,0.25), transparent)" }} />

          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 pb-24 pt-32 lg:grid-cols-[1.15fr_0.85fr] lg:pt-40">
            <div>
              <div data-reveal className="inline-flex items-center gap-2 rounded-full border border-[color:var(--hairline)] bg-white/[0.02] px-3 py-1.5 text-xs text-[color:var(--muted-2)] backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--ember)] shadow-[0_0_12px_var(--ember)]" />
                {c.hero.availability}
              </div>

              <h1 data-reveal className="mt-6 text-balance text-[54px] font-black leading-[0.98] tracking-tight sm:text-[72px] lg:text-[86px]" style={{ fontFamily: "var(--font-display)" }}>
                {c.hero.greeting} <span className="text-[color:var(--ember)]">{c.hero.firstName}</span><br />{c.hero.lastName}
              </h1>

              <p data-reveal className="mt-6 max-w-xl text-balance text-[22px] font-medium leading-[1.25] text-white/90 sm:text-[26px]">{c.hero.tagline}</p>
              <p data-reveal className="mt-5 max-w-xl text-[16px] leading-relaxed text-[color:var(--muted-2)]">{c.hero.intro}</p>

              <div data-reveal className="mt-9 flex flex-wrap items-center gap-3">
                <MagneticButton href={c.hero.ctaPrimary.href}>{c.hero.ctaPrimary.label} <ArrowRight className="h-4 w-4" /></MagneticButton>
                <MagneticButton href={c.hero.ctaSecondary.href} variant="ghost"><Download className="h-4 w-4" /> {c.hero.ctaSecondary.label}</MagneticButton>
                <MagneticButton href={c.hero.ctaTertiary.href} variant="ghost">{c.hero.ctaTertiary.label} <ArrowUpRight className="h-4 w-4" /></MagneticButton>
              </div>

              <div data-reveal className="mt-12 grid max-w-lg grid-cols-3 gap-8">
                {c.hero.stats.map((s) => (
                  <div key={s.label}>
                    <div className="text-4xl font-black text-white" style={{ fontFamily: "var(--font-display)" }}>
                      <Counter to={s.n} suffix={s.suffix} />
                    </div>
                    <div className="mt-1 text-xs uppercase tracking-[0.2em] text-[color:var(--muted-2)]">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div data-reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] w-full">
                <div aria-hidden className="absolute -inset-6 rounded-[36px] blur-2xl opacity-60 animate-ember-pulse"
                  style={{ background: "radial-gradient(closest-side, rgba(255,106,0,0.4), transparent)" }} />
                <div className="absolute inset-0 rounded-[28px] border border-[color:var(--hairline)] bg-[color:var(--card)] overflow-hidden">
                  <img src={portrait} alt={`${c.hero.firstName} ${c.hero.lastName}`} className="h-full w-full object-cover" loading="eager" />
                  <div aria-hidden className="absolute inset-0"
                    style={{ background: "linear-gradient(180deg, transparent 55%, rgba(5,5,5,0.65) 100%), radial-gradient(120% 60% at 100% 0%, rgba(255,106,0,0.18), transparent 60%)" }} />
                </div>

                {c.hero.floatCards[0] && (
                  <div className="absolute -left-6 top-10 hidden animate-float-y rounded-2xl border border-[color:var(--hairline)] bg-[color:var(--card)]/90 px-4 py-3 backdrop-blur sm:block">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-[color:var(--ember)]/15 p-2 text-[color:var(--ember)]"><Icon name={c.hero.floatCards[0].icon} className="h-4 w-4" /></div>
                      <div><div className="text-xs text-[color:var(--muted-2)]">{c.hero.floatCards[0].label}</div><div className="text-sm font-medium">{c.hero.floatCards[0].value}</div></div>
                    </div>
                  </div>
                )}
                {c.hero.floatCards[1] && (
                  <div className="absolute -right-4 bottom-8 hidden animate-float-x rounded-2xl border border-[color:var(--hairline)] bg-[color:var(--card)]/90 px-4 py-3 backdrop-blur sm:block">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-[color:var(--ember)]/15 p-2 text-[color:var(--ember)]"><Icon name={c.hero.floatCards[1].icon} className="h-4 w-4" /></div>
                      <div><div className="text-xs text-[color:var(--muted-2)]">{c.hero.floatCards[1].label}</div><div className="text-sm font-medium">{c.hero.floatCards[1].value}</div></div>
                    </div>
                  </div>
                )}
                <svg aria-hidden className="absolute -right-8 -top-8 h-24 w-24 text-[color:var(--ember)] animate-float-y" viewBox="0 0 100 100" fill="none">
                  <circle cx="50" cy="50" r="46" stroke="currentColor" strokeOpacity="0.4" />
                  <circle cx="50" cy="50" r="30" stroke="currentColor" strokeOpacity="0.25" />
                </svg>
              </div>
            </div>
          </div>

          <div className="hairline-t hairline-b relative overflow-hidden py-5">
            <div className="flex w-[200%] animate-marquee gap-14 whitespace-nowrap text-[color:var(--muted-2)]">
              {[...Array(2)].flatMap((_, k) =>
                c.hero.marquee.map((t) => (
                  <span key={`${k}-${t}`} className="text-sm uppercase tracking-[0.3em]">
                    {t} <span className="mx-6 text-[color:var(--ember)]">✦</span>
                  </span>
                )),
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
                {c.about.heading} <span className="text-[color:var(--ember)]">{c.about.highlightWord}</span>.
              </h2>
              <p className="mt-6 text-[color:var(--muted-2)]">{c.about.body}</p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {c.about.miniCards.map((m) => (
                  <div key={m.title} className="rounded-2xl border border-[color:var(--hairline)] bg-[color:var(--card)] p-4">
                    <Icon name={m.icon} className="h-5 w-5 text-[color:var(--ember)]" />
                    <div className="mt-3 text-sm font-semibold">{m.title}</div>
                    <div className="text-xs text-[color:var(--muted-2)]">{m.description}</div>
                  </div>
                ))}
              </div>
            </div>

            <div data-reveal className="relative">
              <div className="glass rounded-3xl p-8">
                <h3 className="text-lg font-semibold text-[color:var(--ember)]">Mission</h3>
                <p className="mt-2 text-lg text-white/90">{c.about.mission}</p>
                <div className="my-8 h-px bg-[color:var(--hairline)]" />
                <h3 className="text-lg font-semibold text-[color:var(--ember)]">Leadership philosophy</h3>
                <p className="mt-2 text-[color:var(--muted-2)]">{c.about.philosophy}</p>
              </div>

              <div className="mt-10">
                <h3 className="text-sm uppercase tracking-[0.25em] text-[color:var(--muted-2)]">Career journey</h3>
                <ol className="mt-6 space-y-6 border-l border-[color:var(--hairline)] pl-6">
                  {c.about.timeline.map((s) => (
                    <li key={s.year + s.title} className="relative">
                      <span className="absolute -left-[31px] top-1.5 grid h-4 w-4 place-items-center rounded-full bg-[color:var(--ember)] shadow-[0_0_18px_var(--ember)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-black" />
                      </span>
                      <div className="flex items-baseline gap-3">
                        <span className="text-[color:var(--ember)]" style={{ fontFamily: "var(--font-display)" }}>{s.year}</span>
                        <span className="font-medium">{s.title}</span>
                      </div>
                      <p className="mt-1 text-sm text-[color:var(--muted-2)]">{s.description}</p>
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
            <h2 data-reveal className="max-w-3xl text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">{c.services.heading}</h2>
            <p data-reveal className="max-w-sm text-[color:var(--muted-2)]">{c.services.subheading}</p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.services.items.map((s, i) => (
              <div key={s.title} data-reveal
                className={`group relative overflow-hidden rounded-2xl border border-[color:var(--hairline)] bg-[color:var(--card)] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[color:var(--ember)]/70 ${i % 5 === 0 ? "lg:row-span-2" : ""}`}>
                <div aria-hidden className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "linear-gradient(135deg, rgba(255,106,0,0.15), transparent 40%)" }} />
                <div className="relative flex items-start justify-between">
                  <span className="text-4xl font-black text-white/10" style={{ fontFamily: "var(--font-display)" }}>{s.n}</span>
                  <Icon name={s.icon} className="h-6 w-6 text-[color:var(--ember)]" />
                </div>
                <h3 className="relative mt-6 text-xl font-semibold">{s.title}</h3>
                <p className="relative mt-2 text-sm text-[color:var(--muted-2)]">{s.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* WHY */}
        <section id="why" ref={revealWhy} className="mx-auto max-w-7xl px-6 py-28">
          <SectionLabel n="03" t="Why Work With Me" />
          <h2 data-reveal className="mt-6 max-w-3xl text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">{c.values.heading}</h2>

          <div className="mt-16 space-y-10">
            {c.values.items.map((v, i) => (
              <div key={v.title} data-reveal className={`grid items-center gap-6 sm:grid-cols-[80px_1fr_1fr] ${i % 2 === 1 ? "sm:[&>*:nth-child(2)]:order-3" : ""}`}>
                <div className="grid h-16 w-16 place-items-center rounded-2xl border border-[color:var(--hairline)] bg-[color:var(--card)] text-[color:var(--ember)]">
                  <Icon name={v.icon} className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-[color:var(--muted-2)]">0{i + 1}</div>
                  <h3 className="mt-1 text-2xl font-semibold">{v.title}</h3>
                </div>
                <p className="text-[color:var(--muted-2)]">{v.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" ref={revealProjects} className="relative overflow-hidden py-28">
          <div className="mx-auto max-w-7xl px-6">
            <SectionLabel n="04" t="Featured Projects" />
            <h2 data-reveal className="mt-6 max-w-3xl text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">{c.projects.heading}</h2>
          </div>

          <div className="mx-auto mt-20 max-w-7xl space-y-24 px-6">
            {c.projects.items.map((p, i) => (
              <article key={p.title} data-reveal className="group grid gap-10 lg:grid-cols-2 lg:items-center">
                <div className={`relative aspect-[4/3] overflow-hidden rounded-3xl border border-[color:var(--hairline)] bg-[color:var(--card)] ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <ProjectVisual index={i} />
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
                      <span key={t} className="rounded-full border border-[color:var(--hairline)] bg-white/[0.02] px-3 py-1 text-xs text-white/80">{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" ref={revealSkills} className="mx-auto max-w-7xl px-6 py-28">
          <SectionLabel n="05" t="Skills" />
          <h2 data-reveal className="mt-6 max-w-3xl text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">{c.skills.heading}</h2>
          <div className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {c.skills.items.map((s) => <SkillRing key={s.title} label={s.title} value={s.value} />)}
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certs" ref={revealCerts} className="mx-auto max-w-7xl px-6 py-28">
          <SectionLabel n="06" t="Certifications & Learning" />
          <h2 data-reveal className="mt-6 max-w-3xl text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">{c.certifications.heading}</h2>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {c.certifications.items.map((cert, i) => (
              <div key={cert.title + i} data-reveal
                className="group flex items-start gap-6 rounded-2xl border border-[color:var(--hairline)] bg-[color:var(--card)] p-6 transition-colors hover:border-[color:var(--ember)]/60">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-[color:var(--ember)]/10 text-[color:var(--ember)]">
                  <Award className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold">{cert.title}</h3>
                    <span className="text-sm text-[color:var(--ember)]" style={{ fontFamily: "var(--font-display)" }}>{cert.year}</span>
                  </div>
                  <p className="mt-1 text-sm text-[color:var(--muted-2)]">{cert.by}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" ref={revealTest} className="mx-auto max-w-7xl px-6 py-28">
          <SectionLabel n="07" t="Testimonials" />
          <h2 data-reveal className="mt-6 max-w-3xl text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">{c.testimonials.heading}</h2>
          <TestimonialSlider items={c.testimonials.items} />
        </section>

        {/* BLOG */}
        <section id="blog" ref={revealBlog} className="mx-auto max-w-7xl px-6 py-28">
          <SectionLabel n="08" t="Insights" />
          <h2 data-reveal className="mt-6 max-w-3xl text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">{c.blog.heading}</h2>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {c.blog.items.map((p) => (
              <article key={p.title} data-reveal className="group flex h-full flex-col rounded-2xl border border-[color:var(--hairline)] bg-[color:var(--card)] p-6 transition-all hover:-translate-y-1 hover:border-[color:var(--ember)]/70">
                <BookOpen className="h-5 w-5 text-[color:var(--ember)]" />
                <h3 className="mt-4 text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm text-[color:var(--muted-2)]">{p.excerpt}</p>
              </article>
            ))}
          </div>
        </section>

        {/* RESUME */}
        <section id="resume" ref={revealResume} className="mx-auto max-w-7xl px-6 py-28">
          <SectionLabel n="09" t="Resume" />
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div data-reveal>
              <h2 className="text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">{c.resume.heading}</h2>
              <p className="mt-6 text-[color:var(--muted-2)]">{c.resume.body}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <MagneticButton href={c.contact.resumeUrl}><Download className="h-4 w-4" /> Download Resume</MagneticButton>
                <MagneticButton href="#contact" variant="ghost">Request references <ArrowUpRight className="h-4 w-4" /></MagneticButton>
              </div>
            </div>

            <div data-reveal className="glass rounded-3xl p-8">
              <ResumeBlock title="Experience" items={c.resume.experience} />
              <ResumeBlock title="Education" items={c.resume.education} />
              <ResumeBlock title="Core skills" items={c.resume.coreSkills} />
              <ResumeBlock title="Achievements" items={c.resume.achievements} />
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" ref={revealContact} className="relative overflow-hidden py-32">
          <div aria-hidden className="absolute inset-0 opacity-70"
            style={{ background: "radial-gradient(60% 50% at 50% 40%, rgba(255,106,0,0.18), transparent 70%)" }} />
          <div className="relative mx-auto max-w-5xl px-6 text-center">
            <SectionLabel n="10" t="Contact" center />
            <h2 data-reveal className="mt-6 text-balance text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
              {c.contact.heading} <span className="text-[color:var(--ember)]">{c.contact.highlightWord}</span> together.
            </h2>
            <p data-reveal className="mx-auto mt-6 max-w-2xl text-[color:var(--muted-2)]">{c.contact.body}</p>
            <div data-reveal className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <MagneticButton href={`mailto:${c.contact.email}`}><Mail className="h-4 w-4" /> Email me</MagneticButton>
              <MagneticButton href={c.contact.scheduleUrl} variant="ghost"><Calendar className="h-4 w-4" /> Schedule a meeting</MagneticButton>
              <MagneticButton href={c.contact.resumeUrl} variant="ghost"><Download className="h-4 w-4" /> Download CV</MagneticButton>
              <MagneticButton href={c.contact.linkedin} variant="ghost"><Linkedin className="h-4 w-4" /> LinkedIn</MagneticButton>
            </div>
          </div>
        </section>
      </main>

      <Footer c={c} />
    </div>
  );
}

/* -------------------- small components -------------------- */

function Nav({ items }: { items: PortfolioContent["nav"] }) {
  const [open, setOpen] = useState(false);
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
          {items.map((it) => (
            <a key={it.label} href={it.href} className="text-sm text-[color:var(--muted-2)] transition-colors hover:text-white">{it.label}</a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link to="/admin" className="rounded-full border border-[color:var(--hairline)] p-2 text-white/60 transition-colors hover:border-[color:var(--ember)] hover:text-[color:var(--ember)]" aria-label="Admin">
            <Settings className="h-4 w-4" />
          </Link>
          <a href="#contact" className="rounded-full border border-[color:var(--hairline)] px-4 py-2 text-sm transition-colors hover:border-[color:var(--ember)] hover:text-[color:var(--ember)]">Hire me</a>
        </div>
        <button aria-label="Toggle menu" onClick={() => setOpen((v) => !v)} className="md:hidden rounded-md border border-[color:var(--hairline)] p-2">
          <span className="block h-0.5 w-5 bg-white" /><span className="mt-1 block h-0.5 w-5 bg-white" />
        </button>
      </div>
      {open && (
        <div className="border-t border-[color:var(--hairline)] bg-black/80 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-4">
            {items.map((it) => (
              <a key={it.label} href={it.href} onClick={() => setOpen(false)} className="text-base text-white/90">{it.label}</a>
            ))}
            <Link to="/admin" onClick={() => setOpen(false)} className="text-base text-white/90">Admin</Link>
          </div>
        </div>
      )}
    </header>
  );
}

function SectionLabel({ n, t, center = false }: { n: string; t: string; center?: boolean }) {
  return (
    <div data-reveal className={`flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-[color:var(--muted-2)] ${center ? "justify-center" : ""}`}>
      <span className="text-[color:var(--ember)]">{n}</span>
      <span className="h-px w-10 bg-[color:var(--hairline)]" />
      <span>{t}</span>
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
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, hsl(24 90% 12%), hsl(24 90% 4%))` }} />
      <div className="absolute inset-0 grid-bg opacity-40" />
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={`g${index}`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#FF6A00" stopOpacity="0.9" />
            <stop offset="1" stopColor="#FF8A00" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {index % 3 === 0 && (<>
          <rect x="40" y="60" width="140" height="80" rx="10" fill={`url(#g${index})`} opacity="0.7" />
          <rect x="40" y="160" width="90" height="14" rx="4" fill="#fff" opacity="0.15" />
          <rect x="40" y="184" width="140" height="10" rx="4" fill="#fff" opacity="0.1" />
          <rect x="220" y="60" width="140" height="180" rx="12" fill="#fff" opacity="0.05" />
          <circle cx="290" cy="150" r="52" stroke="#FF6A00" strokeWidth="6" fill="none" strokeDasharray="220" strokeDashoffset="60" />
        </>)}
        {index % 3 === 1 && (<>
          <path d="M20 240 L80 180 L140 210 L200 130 L260 160 L320 90 L380 120" stroke={`url(#g${index})`} strokeWidth="4" fill="none" />
          {[80,140,200,260,320,380].map((x,i)=>(<circle key={i} cx={x} cy={[180,210,130,160,90,120][i]} r="5" fill="#FF6A00"/>))}
        </>)}
        {index % 3 === 2 && (<>{Array.from({ length: 6 }).map((_, r) => Array.from({ length: 8 }).map((_, cc) => (
          <rect key={`${r}-${cc}`} x={30 + cc * 44} y={40 + r * 36} width="36" height="28" rx="4" fill={(r + cc) % 5 === 0 ? "#FF6A00" : "#fff"} fillOpacity={(r + cc) % 5 === 0 ? 0.9 : 0.06} />
        )))}</>)}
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
      es.forEach((e) => { if (e.isIntersecting) { setVal(value); io.disconnect(); } });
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
          <circle ref={ref} cx="50" cy="50" r={r} stroke="url(#ring)" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off} style={{ transition: "stroke-dashoffset 1.6s cubic-bezier(.16,1,.3,1)" }} />
          <defs><linearGradient id="ring" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#FF6A00" /><stop offset="1" stopColor="#FF8A00" /></linearGradient></defs>
        </svg>
        <div className="absolute inset-0 grid place-items-center text-lg font-semibold">{val}%</div>
      </div>
      <div className="mt-3 text-sm text-white/85">{label}</div>
    </div>
  );
}

function TestimonialSlider({ items }: { items: { quote: string; name: string; role: string }[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (items.length <= 1) return;
    const id = setInterval(() => setI((v) => (v + 1) % items.length), 6000);
    return () => clearInterval(id);
  }, [items.length]);
  const t = items[i];
  if (!t) return null;
  return (
    <div className="relative mt-14">
      <div className="glass overflow-hidden rounded-3xl p-10 sm:p-14">
        <Quote className="h-8 w-8 text-[color:var(--ember)]" />
        <p key={i} className="mt-6 animate-reveal-up text-balance text-2xl leading-snug text-white sm:text-3xl">"{t.quote}"</p>
        <div className="mt-8 flex items-center justify-between">
          <div>
            <div className="font-semibold">{t.name}</div>
            <div className="text-sm text-[color:var(--muted-2)]">{t.role}</div>
          </div>
          <div className="flex gap-2">
            {items.map((_, idx) => (
              <button key={idx} onClick={() => setI(idx)} aria-label={`Testimonial ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-[color:var(--ember)]" : "w-3 bg-white/20 hover:bg-white/40"}`} />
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
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[color:var(--ember)]" />{i}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Footer({ c }: { c: PortfolioContent }) {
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
          <p className="mt-4 max-w-sm text-sm text-[color:var(--muted-2)]">{c.footer.tagline}</p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted-2)]">Navigate</div>
          <ul className="mt-4 space-y-2 text-sm">
            {c.nav.map((it) => (
              <li key={it.label}><a className="hover:text-[color:var(--ember)]" href={it.href}>{it.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted-2)]">Contact</div>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-[color:var(--ember)]" /> {c.contact.email}</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-[color:var(--ember)]" /> {c.contact.phone}</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[color:var(--ember)]" /> {c.contact.location}</li>
            <li className="flex items-center gap-2"><Linkedin className="h-4 w-4 text-[color:var(--ember)]" />
              <a className="hover:text-[color:var(--ember)]" href={c.contact.linkedin}>LinkedIn Profile</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="hairline-t">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-[color:var(--muted-2)] sm:flex-row">
          <div>© {new Date().getFullYear()} Nkumeh Favour Alozie. All rights reserved.</div>
          <Link to="/admin" className="hover:text-[color:var(--ember)]">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
