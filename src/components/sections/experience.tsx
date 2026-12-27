import Image from "next/image";
import { GrowExpand, ScrollFade, SlideTitle } from "@/components/motions";

const EXPERIENCES = [
  {
    index: "01",
    company: "Phu Hung Securities (PHS)",
    role: "Intern Full-Stack Developer",
    project: "Enterprise Performance & KPI Evaluation System",
    period: "Oct 2026 — Present",
    dateTime: "2026-10",
    location: "Ho Chi Minh City, Vietnam",
    logoSrc: "/companies/phs.webp",
    logoAlt:
      "Phu Hung Securities (PHS) logo — Intern Full-Stack Developer building Enterprise KPI Evaluation System",
    logoPadding: "px-8 py-6",
    logoFit: "object-contain",
    summary:
      "Built an end-to-end enterprise KPI, check-in, and 360-degree evaluation platform replacing legacy HR spreadsheets for 120+ employees and scaling to 230+ company-wide.",
    highlights: [
      "Shipped an interim 360° feedback pilot (Next.js, Apps Script, ExcelJS) in 2 days for 60+ staff, cutting HR consolidation from 4–5 days of overtime to near zero.",
      "Architected NestJS/Prisma/PostgreSQL APIs and a Turborepo Staff & Admin frontend scoring 99 Performance, 96 Accessibility, and 100 Best Practices.",
      "Delivered multi-portal JWT auth, 50+ permission RBAC with HQ/branch routing, Excel bulk imports, and 390+ Vitest unit & E2E tests on GitHub Actions CI.",
    ],
    tags: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "Turborepo", "Vitest"],
  },
  {
    index: "02",
    company: "Amazing Tech",
    role: "Intern Mobile Developer",
    project: "Sicpays (Social Live-Streaming App)",
    period: "Sep 2024 — Mar 2025",
    dateTime: "2024-09/2025-03",
    location: "Ho Chi Minh City, Vietnam",
    logoSrc: "/companies/amazing.webp",
    logoAlt:
      "Amazing Tech logo — Intern Mobile Developer building Sicpays social live-streaming app",
    logoPadding: "p-0",
    logoFit: "object-cover",
    summary:
      "Developed core real-time social, video streaming, and payment features for Sicpays, an Android live-streaming app built with React Native.",
    highlights: [
      "Built live-streaming with real-time chat and instant virtual gifting updates across all active viewers.",
      "Engineered an infinite-scroll video feed with search, filtering, and sorting optimized for Android.",
      "Integrated Stripe wallet top-ups & transaction history, EN/VI localization, dark/light themes, auth, playlists, and watch history.",
    ],
    tags: ["React Native", "Redux Toolkit", "Socket.io", "Stripe", "i18next"],
  },
];

export default function Experience() {
  return (
    <div className="relative min-h-svh w-full flex flex-col overflow-hidden font-nunito-sans">
      <div className="absolute top-0 right-8 hidden md:flex flex-col items-center">
        <GrowExpand
          direction="down"
          size="180px"
          className="w-3 grow-experience shadow-2xl"
        />
        <span className="text-4xl font-black section-index-experience mt-4 tracking-tighter">
          010
        </span>
      </div>

      <div className="absolute top-4 left-4 md:hidden z-20">
        <span className="text-2xl sm:text-3xl font-black section-index-experience">
          010
        </span>
      </div>

      <div className="w-full pt-12 md:pt-20 px-6 md:px-20">
        <div className="flex flex-col items-start">
          <SlideTitle
            direction="left"
            baseColor="bg-primary"
            className="text-4xl md:text-7xl font-black uppercase tracking-widest"
          >
            <span className="text-background dark:text-background font-roboto-mono">
              Experience
            </span>
          </SlideTitle>
          <GrowExpand
            direction="right"
            size="120px"
            className="h-2 grow-experience mt-2"
          />
        </div>
      </div>

      {/* SWISS ARCHITECTURAL ROSTER ROWS (SEO-FRIENDLY) */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 md:px-20 md:py-16 z-10">
        <ol className="w-full max-w-6xl divide-y divide-border border-y border-border">
          {EXPERIENCES.map((exp, i) => (
            <li key={exp.company}>
              <ScrollFade
                direction="up"
                delay={100 + i * 100}
                reduceMotionOnMobile
              >
                <article className="group relative grid grid-cols-1 gap-6 py-8 transition-colors duration-300 hover:bg-card/45 md:grid-cols-[56px_240px_1fr] md:gap-8 md:px-6 md:py-10 lg:grid-cols-[64px_280px_1fr] lg:gap-10">
                  {/* Hover Left Accent Rail */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute bottom-0 left-0 top-0 w-1 origin-top scale-y-0 bg-primary transition-transform duration-300 group-hover:scale-y-100"
                  />

                  {/* Index Column */}
                  <div className="flex items-center justify-between md:flex-col md:items-start md:justify-start md:pt-1">
                    <span className="font-mono text-2xl font-black tracking-tighter text-muted-foreground/35 transition-colors duration-300 group-hover:text-primary md:text-3xl">
                      {exp.index}
                    </span>
                    <time
                      dateTime={exp.dateTime}
                      className="font-mono text-xs font-bold text-primary md:hidden"
                    >
                      {exp.period}
                    </time>
                  </div>

                  {/* Logo Column (Prominent #fff architectural frame) */}
                  <div className="flex flex-col gap-3">
                    <div
                      className={`flex h-32 w-full items-center justify-center overflow-hidden rounded-sm border border-border bg-[#fff] shadow-lg transition-all duration-500 group-hover:-translate-y-0.5 group-hover:border-primary/50 group-hover:shadow-xl sm:h-36 md:h-40 ${exp.logoPadding}`}
                    >
                      <Image
                        src={exp.logoSrc}
                        alt={exp.logoAlt}
                        width={360}
                        height={160}
                        className={`h-full w-full ${exp.logoFit} object-center transition-transform duration-500 group-hover:scale-105`}
                      />
                    </div>
                    <div className="hidden md:block">
                      <time
                        dateTime={exp.dateTime}
                        className="block font-mono text-xs font-bold uppercase tracking-wider text-primary"
                      >
                        {exp.period}
                      </time>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Editorial Content Column */}
                  <div className="flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-2xl font-black tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary md:text-3xl">
                        {exp.company}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-foreground/85 md:text-base">
                        {exp.role}
                        <span className="font-normal text-muted-foreground">
                          {" "}
                          — {exp.project}
                        </span>
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                        {exp.summary}
                      </p>
                    </div>

                    <ul className="space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                      {exp.highlights.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/80" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-sm border border-primary/20 bg-primary/10 px-2.5 py-0.5 font-mono text-xs font-medium text-primary transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </ScrollFade>
            </li>
          ))}
        </ol>
      </div>

      <div className="absolute bottom-0 left-8 hidden md:flex flex-col items-center">
        <span className="text-4xl font-black text-background mt-4 tracking-tighter">
          010
        </span>
        <GrowExpand
          direction="up"
          size="180px"
          className="w-3 grow-experience shadow-2xl"
        />
      </div>

      {/* Subtle background text decoration */}
      <div className="absolute bottom-4 left-6 opacity-5 select-none pointer-events-none">
        <span className="text-8xl md:text-[15rem] font-black text-foreground uppercase tracking-tighter">
          Work
        </span>
      </div>
    </div>
  );
}
