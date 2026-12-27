import {
  ContentCard,
  GrowExpand,
  ScrollFade,
  SlideTitle,
} from "@/components/motions";

export default function Experience() {
  const phsDesc = [
    "Intern Full-Stack Developer | Oct 2026 - Present",
    "Built and launched an interim 360-degree feedback web app (Next.js, Google Apps Script, ExcelJS) in 2 days for 60+ participants, cutting HR consolidation time from 4-5 days of overtime to near zero.",
    "Replaced legacy HR spreadsheets with a self-service KPI, check-in, and 360-degree evaluation platform (NestJS, Prisma, PostgreSQL) serving 120+ employees and scaling to 230+ company-wide.",
    "Built a Turborepo frontend (React, Vite, Redux Toolkit, Tailwind) with Staff & Admin portals hitting 99 Performance, 96 Accessibility, and 100 Best Practices (Lighthouse).",
    "Implemented multi-portal JWT auth, a 50+ permission RBAC system with dynamic HQ/branch approval routing, transactional Excel imports, and 390+ automated Vitest unit/E2E tests on GitHub Actions CI.",
  ];

  const amazingTechDesc = [
    "Intern Mobile Developer | Sep 2024 - Mar 2025",
    "Developed livestreaming with real-time chat and virtual gifting updating instantly for all users on Sicpays.",
    "Built an infinite-scroll video feed with search, filtering, and sorting for Android.",
    "Integrated Stripe for wallet top-ups, transactions, and payment history with error handling.",
    "Enabled English/Vietnamese localization, dark/light theme switching, authentication, profile management, custom playlists, and watch history modules.",
  ];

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

      {/* CONTENT CARDS */}
      <div className="flex-1 flex flex-col items-center justify-center gap-8 p-4 md:p-12 z-10">
        <ScrollFade direction="up" delay={150} className="w-full max-w-6xl">
          <div className="relative h-[45svh] w-full sm:h-[52svh] md:h-auto md:aspect-21/9 lg:aspect-3/1">
            <ContentCard
              imageSrc="/companies/phs.svg"
              title="Phu Hung Securities (PHS)"
              description={phsDesc}
              alt="Phu Hung Securities company banner"
            />
          </div>
        </ScrollFade>

        <ScrollFade direction="up" delay={250} className="w-full max-w-6xl">
          <div className="relative h-[45svh] w-full sm:h-[52svh] md:h-auto md:aspect-21/9 lg:aspect-3/1">
            <ContentCard
              imageSrc="/companies/amazing.webp"
              title="Amazing Tech"
              description={amazingTechDesc}
              alt="Amazing Tech company logo"
            />
          </div>
        </ScrollFade>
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
