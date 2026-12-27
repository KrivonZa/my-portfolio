// Shared resume data: rendered as HTML by /resume and as Markdown by /resume.md and /index.md.

export type Bullet = { label: string; text: string };

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://kevintruong-portfolio.vercel.app";

export const PROFILE = {
  name: "Truong Tan Dung",
  alias: "Kevin Truong",
  title: "JavaScript Full-Stack Developer",
  phone: "+84 944 649 917",
  email: "truongtandung.work253@gmail.com",
  location: "Ho Chi Minh City",
  linkedin: "https://www.linkedin.com/in/kevin-truong-arn320",
  github: "https://github.com/KrivonZa",
  website: "https://kevintruong-portfolio.vercel.app",
};

export const SUMMARY =
  "Full-stack developer who enjoys owning features end-to-end, from database schema to UI. Experienced in building and shipping production web and mobile products across enterprise HR/fintech, logistics, and business management on the TypeScript, React/Next.js, and Node.js/NestJS stack - designing secure REST APIs, granular RBAC, real-time systems (Socket.io, SSE), and multi-portal interfaces.";

export const SKILLS: { label: string; value: string }[] = [
  { label: "Languages", value: "TypeScript, JavaScript" },
  {
    label: "Frontend",
    value:
      "HTML5, CSS3, React, Next.js, Angular, Astro, Vite, Redux Toolkit, Tailwind CSS, Zod, i18next",
  },
  { label: "Backend", value: "Node.js, NestJS, Express, Swagger/OpenAPI" },
  { label: "Mobile", value: "React Native" },
  {
    label: "Databases, Cloud & Tools",
    value:
      "PostgreSQL, MongoDB, Prisma, AWS, Docker, Turborepo, Vitest, Firebase, Git, GitHub Actions, Figma",
  },
];

export const EXPERIENCE: {
  company: string;
  period: string;
  role: string;
  location: string;
  bullets: Bullet[];
}[] = [
  {
    company: "PHU HUNG SECURITIES (PHS)",
    period: "10/2026 - Present",
    role: "Intern Full-Stack Developer | Enterprise Performance & KPI Evaluation System",
    location: "Ho Chi Minh City, Vietnam",
    bullets: [
      {
        label: "Rapid 360-Degree Pilot",
        text: "Built and launched an interim 360-degree feedback web app (Next.js, Google Apps Script, ExcelJS) in 2 days for 60+ participants, cutting HR consolidation time from 4-5 days of overtime to near zero.",
      },
      {
        label: "Enterprise KPI System",
        text: "Replaced legacy and spreadsheet-based HR workflows with a self-service KPI, check-in, and 360-degree evaluation platform (NestJS, Prisma, PostgreSQL) serving 120+ employees initially and scaling to 230+ company-wide.",
      },
      {
        label: "Multi-Portal Frontend & Performance",
        text: "Built a Turborepo frontend (React, Vite, Redux Toolkit, Tailwind) separating Staff and Admin portals with shared UI, applying pilot feedback to hit 99 Performance, 96 Accessibility, and 100 Best Practices (Lighthouse).",
      },
      {
        label: "Access Control & Security",
        text: "Implemented isolated multi-portal JWT authentication and a 50+ permission RBAC system with dynamic HQ/branch approval routing and reporting-line scoping to protect cross-department evaluation data.",
      },
      {
        label: "Automation & Reliability",
        text: "Delivered transactional Excel bulk employee imports, Firebase Storage file handling, and 390+ automated Vitest unit and E2E tests running on GitHub Actions CI to prevent regressions across core workflows.",
      },
    ],
  },
  {
    company: "AMAZING TECH",
    period: "09/2024 - 03/2025",
    role: "Intern Mobile Developer | Sicpays (Social Live-Streaming App)",
    location: "Ho Chi Minh City, Vietnam",
    bullets: [
      {
        label: "Real-Time Features",
        text: "Developed livestreaming with real-time chat and virtual gifting updating instantly for all users.",
      },
      {
        label: "Feed Optimization",
        text: "Built an infinite-scroll video feed with search, filtering, and sorting for Android.",
      },
      {
        label: "Payment Integration",
        text: "Integrated Stripe for wallet top-ups, transactions, and payment history with error handling.",
      },
      {
        label: "Localization & UI Systems",
        text: "Enabled English/Vietnamese localization and dark/light theme switching across the app.",
      },
      {
        label: "Core Mobile Modules",
        text: "Built authentication, profile management, custom playlists, and watch history modules.",
      },
    ],
  },
];

export const PROJECTS: {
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
        text: "Developed Android screens in React Native for product listings, account management, and authentication flows.",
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
        text: "Integrated Goong Map and Leaflet for route visualization and real-time tracking.",
      },
      {
        label: "Real-Time & Web",
        text: "Built Socket.io/NestJS chat and notifications, analytics APIs, and an SEO-optimized Astro site.",
      },
    ],
  },
];

export const CERTIFICATIONS: { name: string; issuer: string; period: string; url: string }[] = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    period: "12/2026 - 12/2029",
    url: "https://www.credly.com/badges/a3f8de5f-0b9a-465a-9dd0-b69cd91460e7/",
  },
];

export const EDUCATION = {
  school: "FPT University",
  period: "2022 - 2026",
  degree:
    "Bachelor of Engineering, Software Engineering (GPA: 3.2/4.0 - Honourable Student in multiple semesters)",
  location: "Ho Chi Minh City",
  notes: [] as string[],
};
