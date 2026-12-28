import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Twitter,
  X,
} from "lucide-react";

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
  Frontend: ["React", "React Native", "TypeScript", "JavaScript", "Tailwind CSS"],
  Backend: ["Node.js", "Express.js", "Laravel", "PHP", "MySQL", "MongoDB"],
  Tools: ["Git", "GitHub", "VS Code", "Postman", "Figma"],
};

type Project = {
  id: string;
  title: string;
  desc: string;
  tags: string[];
  href: string;
  image?: string;
  status?: string;
};

const PROJECTS: Project[] = [
  {
    id: "01",
    title: "DISPATCH",
    desc: "// A government emergency response system featuring ambulance tracking and dispatcher coordination, with primary contributions to the React Native mobile app and web platform.",
    tags: ["React Native", "Laravel", "PHP", "MySQL"],
    href: "https://github.com/iAmKevinKhyle",
    image: "/assets/images/1.png",
    status: "Private Deployment",
  },
  {
    id: "02",
    title: "QTrack",
    desc: "// A QR-based attendance and workforce management system designed to streamline employee attendance monitoring, automate payout calculations, and manage leave requests.",
    tags: ["PHP", "MySQL"],
    href: "https://github.com/iAmKevinKhyle/qtrack",
    image: "/assets/images/3.png",
    status: "Academic Project",
  },
  {
    id: "03",
    title: "RESTAR",
    desc: "// An integrated inventory and point-of-sale system designed to simplify sales transactions, product management, stock monitoring, and inventory tracking.",
    tags: ["React", "Express.js", "MongoDB"],
    href: "https://github.com/iAmKevinKhyle/restar-combined",
    image: "/assets/images/2.png",
  },
];

function ProjectThumbnail({ id, image }: Pick<Project, "id" | "image">) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="relative mb-6 aspect-4/3 overflow-hidden border border-border bg-black">
      <div
        className="absolute inset-0 opacity-40 transition-opacity group-hover:opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      {image && !imageFailed && (
        <img
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setImageFailed(true)}
        />
      )}
      <div className="absolute inset-6 border border-white/30 transition-all group-hover:inset-4 group-hover:border-white" />
      <div className="mono absolute bottom-3 left-3 text-[10px] uppercase tracking-widest text-muted-foreground">
        /img/{id}
      </div>
    </div>
  );
}

const EXPERIENCE = [
  {
    role: "Mobile Application Developer",
    company: "DISPATCH: Ambulance Tracking System — Capstone Project",
    period: "2025 — 2026",
    points: [
      "Primarily responsible for developing the React Native mobile application for emergency responders as part of the Version 2 development.",
      "Collaborated with a teammate on improving the existing Laravel-based web platform for administrators and dispatchers.",
      "Contributed to the development of a multi-platform emergency response system designed for ambulance tracking and response coordination.",
      "Completed development of the Version 2 system as part of a fourth-year capstone project.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "RESTAR: Inventory Management & POS System — Final Project",
    period: "2024 — 2025",
    points: [
      "Contributed to the development of an inventory management and point-of-sale system.",
      "Worked on features designed to streamline sales transactions, product management, and inventory monitoring.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "QTrack: QR-Based Attendance System — Final Project",
    period: "2023 — 2024",
    points: [
      "Collaborated with another developer to build a QR-based attendance and workforce management system.",
      "Contributed to features for attendance monitoring, automated payout calculations, and employee leave requests.",
      "Participated in the development and handover of the system to a succeeding student development team.",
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
            <div className="mono hidden text-xs text-muted-foreground md:block">// scroll</div>
          </div>
          <h2 className="mb-14 text-3xl font-semibold tracking-tight md:text-5xl">{title}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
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
        onKeyDown={(event) => {
            if (event.key === "Escape") setMobileNavOpen(false);
        }}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#top"
            aria-label="Kevin Khyle Gepulle home"
            className="glow-hover inline-flex items-center"
          >
            <img
              src="/assets/icon/logo.png"
              alt=""
              className="h-10 w-20 object-contain invert"
            />
          </a>
          <ul className="hidden items-center gap-6 md:flex md:gap-8">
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
          <button
            type="button"
            className="border border-white/30 p-2 text-foreground transition-colors hover:border-white md:hidden"
            aria-label={mobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileNavOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileNavOpen((open) => !open)}
          >
            {mobileNavOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
        {mobileNavOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-border bg-black/95 px-6 py-3 backdrop-blur-md md:hidden"
          >
            <ul className="mx-auto max-w-6xl divide-y divide-border">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="mono block py-4 text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
                    onClick={() => setMobileNavOpen(false)}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* HERO */}
      <main id="top" className="relative">
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 pt-32 pb-20">
          <div className="reveal">
            <div className="mono mb-8 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              <span className="inline-block h-1.5 w-1.5 animate-pulse bg-white" />
              <span className="caret">// online</span>
            </div>

            <h1 className="min-w-0 max-w-full wrap-anywhere text-[clamp(2rem,11vw,3rem)] font-black leading-[0.95] tracking-tight sm:text-6xl md:text-8xl lg:text-9xl">
              BUILDING
              <br />
              DIGITAL
              <br />
              <span className="italic text-muted-foreground">ARCHITECTURE.</span>
            </h1>

            <p className="mono mt-10 max-w-xl text-sm text-muted-foreground md:text-base">
              {/* REPLACE WITH YOUR NAME AND NICHE */}
              [Kevin Khyle Gepulle] // Full-Stack Developer building practical web and mobile
              applications.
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
              <a
                href="/assets/files/Kevin_Khyle_Gepulle_Resume.pdf"
                download="Kevin_Khyle_Gepulle_Resume.pdf"
                className="mono group inline-flex items-center gap-3 border border-white/50 px-6 py-3 text-xs uppercase tracking-widest text-white transition-all hover:border-white hover:shadow-[0_0_24px_rgba(255,255,255,0.2)]"
              >
                Download Resume
                <Download
                  size={16}
                  className="transition-transform group-hover:translate-y-0.5"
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
                I'm a fourth-year IT student and aspiring full-stack developer who enjoys turning
                ideas into functional web and mobile applications. I focus on building practical
                solutions, writing maintainable code, and creating applications that solve
                real-world problems.
              </p>
              <p>
                My experience spans frontend and backend development, working with technologies like
                React, React Native, TypeScript, Laravel, Node.js, and MySQL. From point-of-sale
                systems and attendance tracking to multi-platform ambulance tracking applications, I
                enjoy exploring different technologies and building solutions that prioritize
                functionality and usability.
              </p>
              <p className="mono text-sm text-foreground/80">
                &gt; currently: sharpening my development skills, building projects, and preparing
                for my first professional opportunity.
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
                  target="_blank"
                  className="block border border-border bg-card p-6 transition-all hover:border-white hover:shadow-[0_0_32px_rgba(255,255,255,0.08)]"
                >
                  <ProjectThumbnail id={p.id} image={p.image} />

                  <div className="mono mb-2 text-[11px] uppercase tracking-widest text-muted-foreground">
                    PROJECT_{p.id}
                  </div>
                  <h3 className="mb-3 text-xl font-semibold tracking-tight">{p.title}</h3>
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
        <Section id="experience" label="[ 004 ] Experience" title="Academic & Development Experience.">
          <ol className="relative border-l border-border pl-8 md:pl-12">
            {EXPERIENCE.map((e, i) => (
              <li key={i} className="group relative pb-14 last:pb-0">
                <span className="absolute -left-1.25 top-2 h-2 w-2 border border-white bg-black transition-all group-hover:bg-white group-hover:shadow-[0_0_16px_rgba(255,255,255,0.6)]" />
                <div className="mono mb-3 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                  {e.period}
                </div>
                <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{e.role}</h3>
                  <span className="mono text-sm text-muted-foreground">@ {e.company}</span>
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
              href="mailto:gepulle.kevs@gmail.com"
              className="mono glow-hover mt-12 inline-flex items-center gap-3 border-b border-white/50 pb-1 text-lg tracking-wide hover:border-white md:text-2xl"
            >
              <Mail size={18} />
              gepulle.kevs@gmail.com
            </a>

            <ul className="mono mt-14 flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-widest text-muted-foreground md:gap-10">
              {/* REPLACE WITH YOUR SOCIAL LINKS */}
              <li>
                <a
                  href="https://github.com/iAmKevinKhyle"
                  target="_blank"
                  rel="noreferrer"
                  className="glow-hover inline-flex items-center gap-2 hover:text-foreground"
                >
                  <Github size={14} /> GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/kevin.gpl.v1"
                  target="_blank"
                  rel="noreferrer"
                  className="glow-hover inline-flex items-center gap-2 hover:text-foreground"
                >
                  <Instagram size={14} /> Instagram
                </a>
              </li>
            </ul>
          </div>

          <div className="border-t border-border">
            <div className="mono mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-[11px] uppercase tracking-widest text-muted-foreground md:flex-row">
              <span>© {new Date().getFullYear()} [Kevin Khyle Gepulle] — All systems nominal.</span>
              <span>v1.0.0 // built with intent</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
