import type { Metadata, Viewport } from "next";
import { Nunito_Sans, Roboto_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";
import ParticlesBackground from "@/components/backgrounds/pacticle-background";
import { ThemeProvider } from "@/hooks/theme-provider";

import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://kevintruong-portfolio.vercel.app";

export const nunitoSansFont = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

export const robotoFont = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#edf2f9" },
    { media: "(prefers-color-scheme: dark)", color: "#111b28" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Kevin Truong | Full-Stack & Mobile Developer",
    template: "%s | Kevin Truong",
  },

  description:
    "Portfolio of Kevin Truong (Truong Tan Dung), a Vietnamese JavaScript Full-Stack & Mobile Developer specializing in TypeScript, React, Next.js, Node.js, NestJS, PostgreSQL, and AWS.",

  keywords: [
    "Kevin Truong",
    "Truong Tan Dung",
    "JavaScript Full-Stack Developer",
    "Full Stack Developer",
    "Mobile Developer",
    "Next.js Developer",
    "React Developer",
    "NestJS Developer",
    "Node.js Developer",
    "TypeScript Developer",
    "PostgreSQL",
    "Prisma",
    "AWS Certified Cloud Practitioner",
    "Vietnam Developer",
  ],

  authors: [{ name: "Kevin Truong", url: siteUrl }],

  creator: "Kevin Truong",

  verification: {
    google: "DJtXSV_5VSx5mRFef0v-RsxDouJfCYaaal862bJ4sO8",
  },

  alternates: {
    canonical: "/",
  },

  manifest: "/manifest.webmanifest",

  icons: {
    icon: [
      { url: "/logo.svg" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Kevin Truong Portfolio",
    locale: "en_US",

    title: "Kevin Truong | Full-Stack & Mobile Developer",

    description:
      "Portfolio of Kevin Truong (Truong Tan Dung), Full-Stack and Mobile Developer building production web and mobile applications with TypeScript, React/Next.js, Node.js/NestJS, and AWS.",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Preview of Kevin Truong developer portfolio website",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Kevin Truong | Full-Stack Developer",

    description: "Portfolio of Kevin Truong, Full-Stack and Mobile Developer.",

    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Kevin Truong",
    alternateName: ["Truong Tan Dung"],
    givenName: "Kevin",
    familyName: "Truong",
    url: siteUrl,
    mainEntityOfPage: siteUrl,
    image: {
      "@type": "ImageObject",
      url: `${siteUrl}/kevin-truong-developer.png`,
      width: 960,
      height: 1440,
    },
    jobTitle: "JavaScript Full-Stack Developer",
    nationality: "Vietnamese",
    description:
      "Kevin Truong (also known as Truong Tan Dung) is a Vietnamese JavaScript Full-Stack and Mobile Developer specializing in TypeScript, React, Next.js, Node.js, NestJS, PostgreSQL, React Native, and AWS.",
    worksFor: {
      "@type": "Organization",
      name: "Phu Hung Securities (PHS)",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "FPT University",
    },
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "AWS Certified Cloud Practitioner",
        credentialCategory: "certification",
        recognizedBy: {
          "@type": "Organization",
          name: "Amazon Web Services",
        },
        url: "https://www.credly.com/badges/a3f8de5f-0b9a-465a-9dd0-b69cd91460e7/",
      },
    ],
    sameAs: [
      "https://github.com/KrivonZa",
      "https://www.linkedin.com/in/kevin-truong-arn320",
      "https://kevintruong-portfolio.vercel.app",
    ],
    knowsLanguage: ["English", "Vietnamese"],
    knowsAbout: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "React Native",
      "AWS",
      "Docker",
      "Turborepo",
      "RBAC",
      "REST APIs",
      "Full Stack Development",
      "Mobile Development",
      "Web Performance",
      "Software Architecture",
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "Kevin Truong Portfolio",
    url: siteUrl,
    author: {
      "@id": `${siteUrl}/#person`,
    },
    inLanguage: "en",
    sameAs: [
      "https://github.com/KrivonZa",
      "https://www.linkedin.com/in/kevin-truong-arn320",
      "https://kevintruong-portfolio.vercel.app",
    ],
  };

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteUrl}/#webpage`,
    url: siteUrl,
    name: "Kevin Truong | Full-Stack & Mobile Developer",
    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
    about: {
      "@id": `${siteUrl}/#person`,
    },
    description:
      "Official portfolio of Kevin Truong, a Vietnamese Full-Stack and Mobile Developer.",
    inLanguage: "en",
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="me" href="https://github.com/KrivonZa" />
        <link rel="me" href="https://www.linkedin.com/in/kevin-truong-arn320" />
      </head>
      <body
        className={`${robotoFont.variable} ${nunitoSansFont.variable} antialiased`}
      >
        <Analytics />
        <SpeedInsights />
        <ParticlesBackground />
        <div className="relative z-10">
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </div>

        <Script
          id="person-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd),
          }}
        />

        <Script
          id="website-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />

        <Script
          id="webpage-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webPageJsonLd),
          }}
        />
      </body>
    </html>
  );
}
