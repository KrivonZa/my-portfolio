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

import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILLS,
  SUMMARY,
  type Bullet,
} from "@/lib/resume-data";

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
            {PROFILE.name}
          </h1>
          <p className="mb-4 mt-1 text-lg font-bold text-primary md:text-xl">
            {PROFILE.title}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground md:text-[15px]">
            <span className="flex items-center gap-1.5">
              <Phone className="size-4 text-primary" />
              {PROFILE.phone}
            </span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-1.5 hover:text-primary"
            >
              <Mail className="size-4 text-primary" />
              {PROFILE.email}
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin className="size-4 text-primary" />
              {PROFILE.location}
            </span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-primary"
            >
              <Linkedin className="size-4 text-primary" />
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-primary"
            >
              <Github className="size-4 text-primary" />
              GitHub
            </a>
            <a
              href={PROFILE.website}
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
              {SUMMARY}
            </p>
          </section>

          <section>
            <SectionTitle>Technical Skills</SectionTitle>
            <div className="grid gap-y-1 text-sm md:grid-cols-[200px_1fr] md:text-[15px]">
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
            <SectionTitle>Education</SectionTitle>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-black text-card-foreground">{EDUCATION.school}</h3>
              <span className="text-sm font-medium text-muted-foreground">{EDUCATION.period}</span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 italic text-muted-foreground">
              <span>{EDUCATION.degree}</span>
              <span className="text-sm">{EDUCATION.location}</span>
            </div>
            {EDUCATION.notes.length > 0 && (
              <ul className="mt-2 list-outside list-disc pl-5 text-sm text-muted-foreground md:text-[15px]">
                {EDUCATION.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            )}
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
                        Credly
                      </a>
                    </h3>
                    <span className="text-sm font-medium text-muted-foreground">{c.period}</span>
                  </div>
                  <div className="italic text-muted-foreground">{c.issuer}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
