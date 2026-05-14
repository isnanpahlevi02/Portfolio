export const site = {
  brand: "Fachri.dev",
  email: "nurfachrialisnan@gmail.com",
  tagline: "Clean code · Maintainable architecture · Fullstack delivery",
};

export const navigationItems = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Blog", href: "#blog" },
];

export const techStack = [
  { name: "Next.js", icon: "nextjs" },
  { name: "React", icon: "react" },
  { name: "TypeScript", icon: "typescript" },
  { name: "NestJS", icon: "nestjs" },
  { name: "Docker", icon: "docker" },
  { name: "Prisma", icon: "prisma" },
  { name: "SQLite", icon: "sqlite" },
  { name: "GitHub Actions", icon: "githubActions" },
] as const;

export const metrics = [
  {
    value: "8+",
    label: "Work stories",
    description: "Across fullstack, ERP, and production support.",
  },
  {
    value: "18",
    label: "Core skills",
    description: "From interface systems to deployment workflow.",
  },
  {
    value: "4",
    label: "Featured builds",
    description: "Focused on practical products and real operations.",
  },
];

export const projects = [
  {
    title: "UISICORE Platform",
    type: "Academic platform",
    description:
      "Consultation, research, and academy platform built for university workflows.",
    stack: "Laravel · React · MySQL",
  },
  {
    title: "Sales Promotion Monitoring",
    type: "Operational dashboard",
    description:
      "Transaction modules, approval flow, and near real-time sales analytics.",
    stack: "Laravel · React · MySQL",
  },
  {
    title: "Travel Booking Platform",
    type: "Product interface",
    description:
      "Booking, payment, voucher, refund, and ship schedule workflows.",
    stack: "Next.js · NestJS · PostgreSQL",
  },
];

export const skills = [
  {
    title: "Frontend Systems",
    items: [
      { name: "Next.js", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    title: "Backend Architecture",
    items: [
      { name: "NestJS", icon: "nestjs" },
      { name: "Laravel", icon: "laravel" },
      { name: "REST API", icon: "api" },
      { name: "Prisma", icon: "prisma" },
    ],
  },
  {
    title: "Delivery & Operations",
    items: [
      { name: "Docker", icon: "docker" },
      { name: "CI/CD", icon: "pipeline" },
      { name: "GitHub Actions", icon: "githubActions" },
      { name: "SEO", icon: "search" },
    ],
  },
  {
    title: "Business Platforms",
    items: [
      { name: "Odoo", icon: "erp" },
      { name: "NetSuite Oracle", icon: "oracle" },
      { name: "Adempiere", icon: "database" },
      { name: "ERP Mapping", icon: "workflow" },
    ],
  },
];

export const services = [
  {
    title: "Real-Time Interfaces",
    description:
      "Build fast, responsive product pages and dashboards with clear data states.",
    preview: "interface",
  },
  {
    title: "Fullstack Modules",
    description:
      "Design API, database, and UI modules that stay readable as features grow.",
    preview: "modules",
  },
  {
    title: "Workflow Automation",
    description:
      "Turn manual business flows into structured systems with validation and auditability.",
    preview: "workflow",
  },
];

export const experiences = [
  {
    company: "PT. Agatos Multi Solusi",
    role: "Fullstack Developer",
    period: "Jan 2026 - Now",
    description:
      "SQL business logic, data integrity, query optimization, and production issue handling.",
  },
  {
    company: "PT. Guide Santai Service",
    role: "Fullstack Developer",
    period: "Aug 2025 - Now",
    description:
      "Next.js booking interface, NestJS API integration, refund and voucher workflows.",
  },
  {
    company: "Blimbing Digital",
    role: "Fullstack Developer",
    period: "Feb 2024 - Oct 2025",
    description:
      "Corporate sites, school systems, recruitment portals, SEO, and Midtrans integration.",
  },
];

export const processSteps = [
  "Map the workflow",
  "Design the data flow",
  "Build small modules",
  "Ship, measure, refine",
];

export const blogPosts = [
  {
    title: "Designing clean fullstack modules",
    description:
      "How I think about separating responsibilities between UI, API, and data access.",
  },
  {
    title: "SQLite and Prisma for learning CMS architecture",
    description:
      "Why a small database is enough to practice real maintainability habits.",
  },
];
