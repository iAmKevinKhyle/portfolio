import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, Linkedin, Twitter, Mail } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

// ————————————————————————————————————————————
// REPLACE PLACEHOLDER CONTENT BELOW WITH YOUR OWN
// ————————————————————————————————————————————

const NAV = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const STACK = {
  Frontend: ["React", "TypeScript", "Next.js", "Tailwind", "Vite", "Framer Motion"],
  Backend: ["Node.js", "Postgres", "Redis", "tRPC", "Go", "Rust"],
  Tools: ["Docker", "Kubernetes", "AWS", "Vercel", "Figma", "Linear"],
};

const PROJECTS = [
  {
    id: "01",
    title: "Autonomous System",
    desc: "// Distributed task orchestration engine with self-healing worker pools and sub-ms scheduling.",
    tags: ["Rust", "Postgres", "gRPC"],
    href: "#",
  },
  {
    id: "02",
    title: "Neural Interface",
    desc: "// Real-time collaborative canvas powered by CRDTs and edge-deployed inference workers.",
    tags: ["TypeScript", "WebGL", "Cloudflare"],
    href: "#",
  },
  {
    id: "03",
    title: "Signal Protocol",
    desc: "// End-to-end encrypted messaging layer with zero-knowledge relay architecture.",
    tags: ["Go", "Noise", "WebRTC"],
    href: "#",
  },
];

const EXPERIENCE = [
  {
    role: "Senior Full-Stack Engineer",
    company: "Nullspace Labs",
    period: "2023 — Present",
    points: [
      "Led migration of the core platform to an edge-first architecture, cutting p95 latency by 62%.",
      "Designed and shipped a self-serve API surface adopted by 12k+ developers.",
      "Mentored a team of 5 engineers across frontend, backend, and infrastructure.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Vector / Studio",
    period: "2020 — 2023",
    points: [
      "Built the initial product from zero to $4M ARR alongside a 3-person founding team.",
      "Owned the design system, component library, and end-to-end product analytics.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Orbit Systems",
    period: "2018 — 2020",
    points: [
      "Shipped a data pipeline processing 200M events/day with 99.99% durability.",
      "Introduced typed contracts across services, eliminating a class of runtime errors.",
    ],
  },
];

function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, shown };
}

function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  const { ref, shown } = useReveal();
  return (
    <section id={id} className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div
          ref={ref}
          className={shown ? "reveal" : "opacity-0"}
          style={shown ? { animationDelay: "0ms" } : undefined}
        >
          <div className="mb-10 flex items-baseline justify-between gap-4">
            <div className="mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              {label}
            </div>
            <div className="mono hidden text-xs text-muted-foreground md:block">
              // scroll
            </div>
          </div>
          <h2 className="mb-14 text-3xl font-semibold tracking-tight md:text-5xl">
            {title}
          </h2>
          {children}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-border bg-black/70 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="mono glow-hover text-sm font-bold tracking-widest">
            {/* REPLACE WITH YOUR INITIALS/LOGO */}
            [YN]
          </a>
          <ul className="flex items-center gap-6 md:gap-8">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="mono glow-hover text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* HERO */}
      <main id="top" className="relative">
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 pt-32 pb-20">
          <div className="reveal">
            <div className="mono mb-8 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              <span className="inline-block h-1.5 w-1.5 animate-pulse bg-white" />
              <span className="caret">// online</span>
            </div>

            <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl md:text-8xl lg:text-9xl">
              BUILDING
              <br />
              DIGITAL
              <br />
              <span className="italic text-muted-foreground">ARCHITECTURE.</span>
            </h1>

            <p className="mono mt-10 max-w-xl text-sm text-muted-foreground md:text-base">
              {/* REPLACE WITH YOUR NAME AND NICHE */}
              [Your Name] // Full-Stack Developer specializing in [Your Niche].
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="mono group inline-flex items-center gap-3 border border-white bg-white px-6 py-3 text-xs uppercase tracking-widest text-black transition-all hover:bg-transparent hover:text-white hover:shadow-[0_0_24px_rgba(255,255,255,0.35)]"
              >
                View Work
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#contact"
                className="mono group inline-flex items-center gap-3 border border-white/50 px-6 py-3 text-xs uppercase tracking-widest text-white transition-all hover:border-white hover:shadow-[0_0_24px_rgba(255,255,255,0.2)]"
              >
                Contact
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>

          <div className="mono absolute bottom-8 left-6 hidden text-xs text-muted-foreground md:block">
            [ 001 / 006 ] — hero
          </div>
          <div className="mono absolute bottom-8 right-6 hidden text-xs text-muted-foreground md:block">
            scroll ↓
          </div>
        </div>

        {/* ABOUT */}
        <Section id="about" label="[ 002 ] About" title="A brief on what I do.">
          <div className="grid gap-12 md:grid-cols-2 md:gap-20">
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              {/* REPLACE WITH YOUR BIO */}
              <p>
                I'm a full-stack developer obsessed with the seam between
                interface and infrastructure — where a rendered pixel meets a
                packet on the wire. I build systems that feel inevitable:
                minimal on the surface, uncompromising underneath.
              </p>
              <p>
                My work spans product engineering, developer tooling, and
                platform design. I care about latency budgets, type safety,
                and interfaces that respect the user's attention.
              </p>
              <p className="mono text-sm text-foreground/80">
                &gt; currently: building at [Company] and shipping side quests
                after dark.
              </p>
            </div>

            <div className="space-y-8">
              {Object.entries(STACK).map(([group, items]) => (
                <div key={group}>
                  <div className="mono mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    <span className="h-px w-6 bg-white/40" />
                    {group}
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {items.map((t) => (
                      <li
                        key={t}
                        className="mono border border-border px-3 py-1.5 text-xs text-foreground/90 transition-all hover:border-white hover:shadow-[0_0_16px_rgba(255,255,255,0.15)]"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* PROJECTS */}
        <Section id="projects" label="[ 003 ] Projects" title="Selected work.">
          <ul className="grid gap-6 md:grid-cols-3">
            {PROJECTS.map((p) => (
              <li key={p.id} className="group">
                <a
                  href={p.href}
                  className="block border border-border bg-card p-6 transition-all hover:border-white hover:shadow-[0_0_32px_rgba(255,255,255,0.08)]"
                >
                  {/* REPLACE WITH PROJECT IMAGE */}
                  <div className="relative mb-6 aspect-[4/3] overflow-hidden border border-border bg-black">
                    <div
                      className="absolute inset-0 opacity-40 transition-opacity group-hover:opacity-70"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)",
                        backgroundSize: "24px 24px",
                      }}
                    />
                    <div className="absolute inset-6 border border-white/30 transition-all group-hover:inset-4 group-hover:border-white" />
                    <div className="mono absolute bottom-3 left-3 text-[10px] uppercase tracking-widest text-muted-foreground">
                      /img/{p.id}
                    </div>
                  </div>

                  <div className="mono mb-2 text-[11px] uppercase tracking-widest text-muted-foreground">
                    PROJECT_{p.id}
                  </div>
                  <h3 className="mb-3 text-xl font-semibold tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mono mb-5 text-xs leading-relaxed text-muted-foreground">
                    {p.desc}
                  </p>
                  <ul className="mb-6 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <li
                        key={t}
                        className="mono border border-border px-2 py-0.5 text-[10px] uppercase tracking-widest text-foreground/80"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mono flex items-center justify-between text-xs uppercase tracking-widest">
                    <span className="text-foreground group-hover:[text-shadow:0_0_12px_rgba(255,255,255,0.6)]">
                      View →
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        {/* EXPERIENCE */}
        <Section id="experience" label="[ 004 ] Experience" title="Timeline / trajectory.">
          <ol className="relative border-l border-border pl-8 md:pl-12">
            {EXPERIENCE.map((e, i) => (
              <li key={i} className="group relative pb-14 last:pb-0">
                <span className="absolute -left-[5px] top-2 h-2 w-2 border border-white bg-black transition-all group-hover:bg-white group-hover:shadow-[0_0_16px_rgba(255,255,255,0.6)]" />
                <div className="mono mb-3 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                  {e.period}
                </div>
                <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                    {e.role}
                  </h3>
                  <span className="mono text-sm text-muted-foreground">
                    @ {e.company}
                  </span>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground md:text-base">
                  {e.points.map((pt, j) => (
                    <li key={j} className="flex gap-3">
                      <span className="mono mt-1.5 h-px w-4 shrink-0 bg-muted-foreground/60" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        {/* CONTACT */}
        <section id="contact" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-32 text-center md:py-48">
            <div className="mono mb-8 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              <span className="h-px w-8 bg-muted-foreground/60" />
              [ 005 ] Contact
              <span className="h-px w-8 bg-muted-foreground/60" />
            </div>
            <h2 className="text-4xl font-black leading-[0.95] tracking-tight sm:text-6xl md:text-7xl">
              LET'S BUILD
              <br />
              THE <span className="italic text-muted-foreground">FUTURE.</span>
            </h2>

            {/* REPLACE WITH YOUR EMAIL */}
            <a
              href="mailto:hello@yourdomain.com"
              className="mono glow-hover mt-12 inline-flex items-center gap-3 border-b border-white/50 pb-1 text-lg tracking-wide hover:border-white md:text-2xl"
            >
              <Mail size={18} />
              hello@yourdomain.com
            </a>

            <ul className="mono mt-14 flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-widest text-muted-foreground md:gap-10">
              {/* REPLACE WITH YOUR SOCIAL LINKS */}
              <li>
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="glow-hover inline-flex items-center gap-2 hover:text-foreground"
                >
                  <Github size={14} /> GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="glow-hover inline-flex items-center gap-2 hover:text-foreground"
                >
                  <Linkedin size={14} /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="glow-hover inline-flex items-center gap-2 hover:text-foreground"
                >
                  <Twitter size={14} /> Twitter / X
                </a>
              </li>
            </ul>
          </div>

          <div className="border-t border-border">
            <div className="mono mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-[11px] uppercase tracking-widest text-muted-foreground md:flex-row">
              <span>© {new Date().getFullYear()} [Your Name] — All systems nominal.</span>
              <span>v1.0.0 // built with intent</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
