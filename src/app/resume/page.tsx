"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Printer,
  Mail,
  Github,
  Linkedin,
  Globe,
  Phone,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type Bullet = { label: string; text: string };

const SKILLS: { label: string; value: string }[] = [
  { label: "Languages", value: "TypeScript, JavaScript" },
  {
    label: "Frontend",
    value:
      "HTML5, CSS3, ReactJS, Next.js, Angular, Astro, Redux Toolkit, Tailwind CSS, Bootstrap",
  },
  { label: "Backend", value: "Node.js, NestJS, Express" },
  { label: "Mobile", value: "React Native" },
  { label: "Databases & Tools", value: "MongoDB, PostgreSQL, Prisma, Git, Figma" },
];

const EXPERIENCE: {
  company: string;
  period: string;
  role: string;
  location: string;
  bullets: Bullet[];
}[] = [
  {
    company: "AMAZING TECH",
    period: "09/2024 - 03/2025",
    role: "Intern Mobile Developer | Sicpays (Social Live-Streaming App)",
    location: "Ho Chi Minh City, Vietnam",
    bullets: [
      {
        label: "Real-Time Features",
        text: "Developed livestreaming capabilities including real-time chat and a virtual gifting system that updates instantly for all users during live sessions.",
      },
      {
        label: "Feed Optimization",
        text: "Built an infinite-scroll video feed with search, filtering, and sorting to handle large media content lists smoothly on Android devices.",
      },
      {
        label: "Payment Integration",
        text: "Integrated Stripe payments to handle wallet top-ups, transaction flows, and payment history with robust error handling.",
      },
      {
        label: "Localization & UI Systems",
        text: "Enabled multi-language support (English/Vietnamese) and dark/light theme switching across the entire application.",
      },
      {
        label: "Core Mobile Modules",
        text: "Developed core mobile features including authentication, profile management, custom playlists, and watch history.",
      },
    ],
  },
];

const PROJECTS: {
  title: string;
  repo: string;
  period: string;
  role: string;
  bullets: Bullet[];
}[] = [
  {
    title: "B-ShowSell: Brand Collaboration & KPI Management Platform",
    repo: "https://github.com/SEP490-Project",
    period: "09/2025 - 01/2026",
    role: "Frontend & Mobile Developer",
    bullets: [
      {
        label: "Tech Stack",
        text: "React, TypeScript, Redux Toolkit, SSE, Recharts, Tiptap, React Hook Form, Yup, React Native.",
      },
      {
        label: "Frontend Architecture",
        text: "Developed the React/TypeScript web application with reusable components, authentication flows, dashboards, and shared state management using Redux Toolkit.",
      },
      {
        label: "Real-Time Synchronization",
        text: "Built real-time notification synchronization using SSE and KPI dashboards with Recharts to visualize campaign performance across multiple user roles.",
      },
      {
        label: "Content Management",
        text: "Integrated Tiptap with media upload support and implemented complex form flows and validation using React Hook Form and Yup.",
      },
      {
        label: "Mobile Engineering",
        text: "Developed React Native screens for product listings, account management, and authentication flows targeting Android.",
      },
    ],
  },
  {
    title: "Flipship: Smart Logistics Platform",
    repo: "https://github.com/Logistic-Flipship",
    period: "04/2025 - 08/2025",
    role: "Frontend & Backend Developer",
    bullets: [
      {
        label: "Tech Stack",
        text: "NestJS, Prisma, PostgreSQL, Next.js, Astro, React Native, Goong Map, Leaflet, Socket.io.",
      },
      {
        label: "API Development",
        text: "Contributed to Prisma/PostgreSQL schema design and built NestJS REST APIs for order and package management, route planning, and trip assignment.",
      },
      {
        label: "Multi-Platform Development",
        text: "Built Next.js/Astro web portals and React Native mobile screens supporting Admin, Company, Driver, and Customer workflows.",
      },
      {
        label: "GIS & Location Services",
        text: "Integrated Goong Map and Leaflet for route visualization and real-time location tracking across web and mobile applications.",
      },
      {
        label: "Real-Time Communication",
        text: "Built real-time chat and notification features using Socket.io/NestJS, contributed to dashboard analytics APIs, and developed an SEO-optimized Astro landing page for the platform.",
      },
    ],
  },
  {
    title: "EduCare: School Healthcare Management Platform",
    repo: "https://github.com/WDP301-SMMS",
    period: "03/2025 - 07/2025",
    role: "Backend & Mobile Developer",
    bullets: [
      {
        label: "Tech Stack",
        text: "Node.js, Express, PostgreSQL, React Native, Firebase, React.",
      },
      {
        label: "Core API & Access Control",
        text: "Developed Node.js/Express APIs for authentication, role-based access control, vaccination campaigns, health records, and appointment workflows using PostgreSQL.",
      },
      {
        label: "Cross-Platform Mobile",
        text: "Built React Native features for health profiles, appointments, medication management, notifications, and chat across parent and staff applications.",
      },
      {
        label: "Push Notifications & Data Sync",
        text: "Set up Firebase Cloud Messaging for push notifications and implemented data synchronization features to improve communication between mobile clients and backend services.",
      },
      {
        label: "Admin Interfaces",
        text: "Built React-based management interfaces for user administration, vaccination campaign oversight, and health-record reporting, along with UI enhancements for administrative workflows.",
      },
    ],
  },
];

const CERTIFICATIONS: { name: string; issuer: string; period: string; url: string }[] = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services Training and Certification",
    period: "12/2026 - 12/2029",
    url: "https://www.credly.com/badges/a3f8de5f-0b9a-465a-9dd0-b69cd91460e7/",
  },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-4 border-b border-border pb-1">
      <div className="h-8 w-1.5 bg-primary" />
      <h2 className="text-xl font-black tracking-wide text-foreground">{children}</h2>
    </div>
  );
}

function BulletList({ items }: { items: Bullet[] }) {
  return (
    <ul className="mt-2 list-outside list-disc space-y-1.5 pl-5 text-sm text-muted-foreground md:text-[15px]">
      {items.map((b) => (
        <li key={b.label}>
          <span className="font-semibold text-foreground">{b.label}:</span> {b.text}
        </li>
      ))}
    </ul>
  );
}

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-background px-4 py-8 font-nunito-sans print:bg-white print:p-0">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--color-primary),transparent_45%),radial-gradient(circle_at_bottom_left,var(--color-accent),transparent_40%)] opacity-20 print:hidden"
      />

      <div className="relative mx-auto mb-6 flex max-w-5xl flex-wrap gap-3 print:hidden">
        <Button
          asChild
          variant="outline"
          className="h-10 rounded-lg border-border bg-card/80 px-5 text-foreground backdrop-blur"
        >
          <Link href="/">
            <ArrowLeft className="size-4" />
            Back
          </Link>
        </Button>

        <Button
          onClick={handlePrint}
          variant="slideRight"
          className="h-10 rounded-lg border border-primary/30 bg-card/80 px-5 font-semibold backdrop-blur"
        >
          <Printer className="size-4" />
          Print
        </Button>
      </div>

      <div className="relative mx-auto max-w-5xl rounded-2xl border border-border/70 bg-card/85 p-6 shadow-2xl backdrop-blur-sm md:p-10 print:max-w-full print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none">
        <header className="mb-8 border-b border-border pb-6">
          <h1 className="text-4xl font-black tracking-tight text-card-foreground md:text-5xl">
            Truong Tan Dung
          </h1>
          <p className="mb-4 mt-1 text-lg font-bold text-primary md:text-xl">
            JavaScript Full-Stack Developer
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground md:text-[15px]">
            <span className="flex items-center gap-1.5">
              <Phone className="size-4 text-primary" />
              +84 944 649 917
            </span>
            <a
              href="mailto:truongtandung.work253@gmail.com"
              className="flex items-center gap-1.5 hover:text-primary"
            >
              <Mail className="size-4 text-primary" />
              truongtandung.work253@gmail.com
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin className="size-4 text-primary" />
              Ho Chi Minh City
            </span>
            <a
              href="https://www.linkedin.com/in/kevin-truong-arn320"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-primary"
            >
              <Linkedin className="size-4 text-primary" />
              LinkedIn
            </a>
            <a
              href="https://github.com/KrivonZa"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-primary"
            >
              <Github className="size-4 text-primary" />
              GitHub
            </a>
            <a
              href="https://kevintruong-portfolio.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-primary"
            >
              <Globe className="size-4 text-primary" />
              Portfolio
            </a>
          </div>
        </header>

        <div className="space-y-8">
          <section>
            <SectionTitle>Summary</SectionTitle>
            <p className="text-sm leading-relaxed text-muted-foreground md:text-[15px]">
              Full-stack developer who enjoys owning features end-to-end, from database schema to
              UI. Over the past year, I&apos;ve built and shipped three full-stack products across
              logistics, healthcare, and business management, primarily on the React/Next.js and
              Node.js/NestJS stack — designing REST APIs, real-time features (Socket.io, SSE), and
              the interfaces that consume them. I move comfortably between frontend and backend.
            </p>
          </section>

          <section>
            <SectionTitle>Technical Skills</SectionTitle>
            <div className="grid gap-y-1 text-sm md:grid-cols-[170px_1fr] md:text-[15px]">
              {SKILLS.map((s) => (
                <div key={s.label} className="contents">
                  <span className="font-bold text-foreground">{s.label}:</span>
                  <span className="text-muted-foreground">{s.value}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle>Work Experience</SectionTitle>
            {EXPERIENCE.map((exp) => (
              <div key={exp.company} className="mb-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-lg font-black text-card-foreground">{exp.company}</h3>
                  <span className="text-sm font-medium text-muted-foreground">{exp.period}</span>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 italic text-muted-foreground">
                  <span>{exp.role}</span>
                  <span className="text-sm">{exp.location}</span>
                </div>
                <BulletList items={exp.bullets} />
              </div>
            ))}
          </section>

          <section>
            <SectionTitle>Projects</SectionTitle>
            <div className="space-y-6">
              {PROJECTS.map((p) => (
                <div key={p.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-lg font-black text-card-foreground">
                      {p.title}
                      <span className="font-normal text-muted-foreground"> | </span>
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-semibold text-primary hover:underline"
                      >
                        GitHub
                      </a>
                    </h3>
                    <span className="text-sm font-medium text-muted-foreground">{p.period}</span>
                  </div>
                  <div className="text-sm font-semibold italic text-primary">{p.role}</div>
                  <BulletList items={p.bullets} />
                </div>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle>Certifications</SectionTitle>
            <div className="space-y-3">
              {CERTIFICATIONS.map((c) => (
                <div key={c.name}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="font-black text-card-foreground">
                      {c.name}
                      <span className="font-normal text-muted-foreground"> | </span>
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-primary hover:underline"
                      >
                        Credential
                      </a>
                    </h3>
                    <span className="text-sm font-medium text-muted-foreground">{c.period}</span>
                  </div>
                  <div className="italic text-muted-foreground">{c.issuer}</div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle>Education</SectionTitle>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-black text-card-foreground">FPT University</h3>
              <span className="text-sm font-medium text-muted-foreground">2022 - 2026</span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 italic text-muted-foreground">
              <span>Bachelor of Engineering, Software Engineering (GPA: 3.2/4.0)</span>
              <span className="text-sm">Ho Chi Minh City</span>
            </div>
            <ul className="mt-2 list-outside list-disc pl-5 text-sm text-muted-foreground md:text-[15px]">
              <li>Recognized as an honourable student in multiple semesters.</li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
