import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Truong Tan Dung (Kevin Truong) — JavaScript Full-Stack Developer experienced with TypeScript, React, Next.js, Node.js, NestJS, PostgreSQL, Prisma, React Native, and AWS Certified Cloud Practitioner.",
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
