import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { GrowExpand, ScrollFade, SlideTitle } from "@/components/motions";

const CERTIFICATIONS = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services Training and Certification",
    level: "Foundational",
    issued: "Dec 2026",
    expires: "Dec 2029",
    description:
      "Validates foundational AWS knowledge and cloud fluency — understanding core AWS services, their use cases, and how to set up AWS-focused projects.",
    skills: ["AWS Cloud", "Cloud Computing", "Cloud Services", "Cloud Platform"],
    url: "https://www.credly.com/badges/a3f8de5f-0b9a-465a-9dd0-b69cd91460e7/",
    image: "/certifications/aws-cloud-practitioner.png",
  },
];

export default function Certifications() {
  return (
    <div className="relative min-h-svh w-full flex flex-col overflow-hidden font-nunito-sans">
      <div className="absolute top-0 right-8 hidden md:flex flex-col items-center">
        <GrowExpand
          direction="down"
          size="180px"
          className="w-3 grow-certifications shadow-2xl"
        />
        <span className="text-4xl font-black section-index-certifications mt-4 tracking-tighter">
          100
        </span>
      </div>

      <div className="absolute top-4 left-4 md:hidden z-20">
        <span className="text-2xl sm:text-3xl font-black section-index-certifications">
          100
        </span>
      </div>

      <div className="w-full pt-12 md:pt-20 px-6 md:px-20">
        <div className="flex flex-col items-start">
          <SlideTitle
            direction="left"
            baseColor="bg-primary"
            className="text-3xl sm:text-4xl md:text-7xl font-black uppercase tracking-wider sm:tracking-widest"
          >
            <span className="text-background dark:text-background font-roboto-mono">
              Certifications
            </span>
          </SlideTitle>
          <GrowExpand
            direction="right"
            size="120px"
            className="h-2 grow-certifications mt-2"
          />
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 md:p-12 z-10">
        <div className="w-full max-w-5xl space-y-8">
          {CERTIFICATIONS.map((cert, i) => (
            <ScrollFade key={cert.name} direction="up" delay={200 + i * 100}>
              <article className="group relative flex flex-col gap-6 rounded-2xl border border-border/70 bg-card/80 p-6 shadow-2xl backdrop-blur-sm transition-colors hover:border-primary/60 md:flex-row md:items-center md:p-10">
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Verify ${cert.name} on Credly`}
                  className="relative size-32 shrink-0 self-center transition-transform duration-300 group-hover:scale-105 md:size-40"
                >
                  <Image
                    src={cert.image}
                    alt={`${cert.name} badge`}
                    fill
                    sizes="(min-width: 768px) 160px, 128px"
                    className="object-contain drop-shadow-xl"
                  />
                </a>

                <div className="flex-1 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                    <span>{cert.level}</span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-muted-foreground">
                      {cert.issued} - {cert.expires}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-card-foreground md:text-3xl">
                    {cert.name}
                  </h3>
                  <p className="italic text-muted-foreground">{cert.issuer}</p>
                  <p className="text-sm text-muted-foreground md:text-base">
                    {cert.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 pt-2 text-sm font-bold text-primary hover:underline"
                  >
                    Verify on Credly
                    <ExternalLink className="size-4" />
                  </a>
                </div>
              </article>
            </ScrollFade>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-8 hidden md:flex flex-col items-center">
        <span className="text-4xl font-black text-background mt-4 tracking-tighter">
          100
        </span>
        <GrowExpand
          direction="up"
          size="180px"
          className="w-3 grow-certifications shadow-2xl"
        />
      </div>

      <div className="absolute bottom-4 right-6 opacity-5 select-none pointer-events-none">
        <span className="text-8xl md:text-[12rem] font-black text-foreground uppercase tracking-tighter">
          Proof
        </span>
      </div>
    </div>
  );
}
