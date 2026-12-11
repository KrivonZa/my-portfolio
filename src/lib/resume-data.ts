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
  "Full-stack developer who enjoys owning features end-to-end, from database schema to UI. Over the past year, I've built and shipped three full-stack products across logistics, healthcare, and business management, primarily on the React/Next.js and Node.js/NestJS stack — designing REST APIs, real-time features (Socket.io, SSE), and the interfaces that consume them. I move comfortably between frontend and backend.";

export const SKILLS: { label: string; value: string }[] = [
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

export const EXPERIENCE: {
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

export const CERTIFICATIONS: { name: string; issuer: string; period: string; url: string }[] = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services Training and Certification",
    period: "12/2026 - 12/2029",
    url: "https://www.credly.com/badges/a3f8de5f-0b9a-465a-9dd0-b69cd91460e7/",
  },
];

export const EDUCATION = {
  school: "FPT University",
  period: "2022 - 2026",
  degree: "Bachelor of Engineering, Software Engineering (GPA: 3.2/4.0)",
  location: "Ho Chi Minh City",
  notes: ["Recognized as an honourable student in multiple semesters."],
};
