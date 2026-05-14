import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const date = (value: string) => new Date(`${value}T00:00:00.000Z`);

function isPrismaErrorCode(error: unknown, code: string) {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code?: unknown }).code === code
  );
}

async function main() {
  await prisma.contactMessage.deleteMany();
  await prisma.certificate.deleteMany();
  await prisma.education.deleteMany();
  await prisma.experience.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.project.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.siteSetting.deleteMany();
  await prisma.user.deleteMany();

  const admin = await prisma.user.create({
    data: {
      email: 'nurfachrialisnan@gmail.com',
      passwordHash: 'dev-password-hash-placeholder',
      name: 'Nurfachrial Isnan Pahlevi',
      role: 'admin',
      profile: {
        create: {
          title: 'Fullstack Developer',
          bio: 'Information Systems graduate focused on full stack development with hands-on experience in React, Next.js, Laravel, NestJS, CI/CD, Docker, SEO, and ERP implementation using Odoo, NetSuite Oracle, and Adempiere.',
          location: 'Surabaya, Jawa Timur',
          linkedin: 'https://www.linkedin.com/in/nurfachrialisnanpahlevi',
        },
      },
    },
  });

  await prisma.skill.createMany({
    data: [
      { name: 'JavaScript', category: 'Programming Language', sortOrder: 1 },
      { name: 'TypeScript', category: 'Programming Language', sortOrder: 2 },
      { name: 'PHP', category: 'Programming Language', sortOrder: 3 },
      { name: 'React.js', category: 'Frontend', sortOrder: 4 },
      { name: 'Next.js', category: 'Frontend', sortOrder: 5 },
      { name: 'Vue.js', category: 'Frontend', sortOrder: 6 },
      { name: 'Flutter', category: 'Mobile', sortOrder: 7 },
      { name: 'NestJS', category: 'Backend', sortOrder: 8 },
      { name: 'Laravel', category: 'Backend', sortOrder: 9 },
      { name: 'MySQL', category: 'Database', sortOrder: 10 },
      { name: 'PostgreSQL', category: 'Database', sortOrder: 11 },
      { name: 'Docker', category: 'DevOps', sortOrder: 12 },
      { name: 'Git', category: 'DevOps', sortOrder: 13 },
      { name: 'CI/CD', category: 'DevOps', sortOrder: 14 },
      { name: 'SEO', category: 'Growth', sortOrder: 15 },
      { name: 'Odoo', category: 'ERP', sortOrder: 16 },
      { name: 'NetSuite Oracle', category: 'ERP', sortOrder: 17 },
      { name: 'Adempiere', category: 'ERP', sortOrder: 18 },
    ],
  });

  await prisma.experience.createMany({
    data: [
      {
        company: 'PT. Agatos Multi Solusi',
        role: 'Fullstack Developer',
        location: 'Surabaya, Jawa Timur',
        startDate: date('2026-01-01'),
        isCurrent: true,
        description:
          'Developed database-level business logic with SQL stored procedures and triggers, designed operational data flows, optimized query performance, and handled production issues end-to-end.',
      },
      {
        company: 'PT. Guide Santai Service',
        role: 'Fullstack Developer',
        location: 'Jogjakarta, Remote',
        startDate: date('2025-08-01'),
        isCurrent: true,
        description:
          'Built booking and travel platform interfaces using Next.js, TypeScript, and Tailwind, integrated NestJS and PostgreSQL APIs, and maintained SEO and Lighthouse performance standards.',
      },
      {
        company: 'PT. Sinergi Mitra Investama',
        role: 'IT ERP Project Support',
        location: 'Gresik, Jawa Timur',
        startDate: date('2025-08-01'),
        endDate: date('2025-11-30'),
        description:
          'Supported ERP implementation across finance, accounting, purchasing, and sales modules through data mapping, validation, workflow verification, and vendor reporting.',
      },
      {
        company: 'PT. Petrokimia Gresik',
        role: 'Fullstack Developer Intern',
        location: 'Gresik, Jawa Timur',
        startDate: date('2025-07-01'),
        endDate: date('2025-09-30'),
        description:
          'Developed a Flutter app for drone rental and agricultural product sales, with Laravel REST APIs and PostgreSQL database management.',
      },
      {
        company: 'Blimbing Digital',
        role: 'Fullstack Developer',
        location: 'Gresik, Jawa Timur',
        startDate: date('2024-02-01'),
        endDate: date('2025-10-31'),
        description:
          'Managed website redesigns with Laravel and React, developed school finance and enrollment systems with Midtrans integration, and built recruitment management websites.',
      },
    ],
  });

  await prisma.project.createMany({
    data: [
      {
        title: 'UISICORE Platform',
        slug: 'uisicore-platform',
        description:
          'Consultation, research, and academy platform for Universitas Internasional Semen Indonesia.',
        content:
          'Designed and developed a Laravel, React.js, and MySQL platform for academic consultation, research workflows, and internal academy needs.',
        techStack: 'Laravel, React.js, MySQL',
        isFeatured: true,
        sortOrder: 1,
      },
      {
        title: 'Sales Promotion Monitoring App',
        slug: 'sales-promotion-monitoring-app',
        description:
          'Operational monitoring application for sales promotion activities at PT Semen Indonesia Group.',
        content:
          'Developed transaction modules, near real-time analytics dashboards, validation and approval workflows, and a modern responsive UI.',
        techStack: 'Laravel, React.js, MySQL',
        isFeatured: true,
        sortOrder: 2,
      },
      {
        title: 'Travel Booking Platform',
        slug: 'travel-booking-platform',
        description:
          'Booking platform interface for travel, payment, refund, voucher, and ship schedule workflows.',
        content:
          'Built frontend modules with Next.js, TypeScript, and Tailwind, integrating backend APIs built with NestJS and PostgreSQL.',
        techStack: 'Next.js, TypeScript, Tailwind CSS, NestJS, PostgreSQL',
        isFeatured: true,
        sortOrder: 3,
      },
      {
        title: 'Digital Queue System',
        slug: 'digital-queue-system',
        description:
          'Real-time digital queue system for Pelaihari District Court.',
        content:
          'Built a Laravel and React.js based queue system focused on operational clarity and real-time service flow.',
        techStack: 'Laravel, React.js',
        sortOrder: 4,
      },
    ],
  });

  await prisma.education.create({
    data: {
      institution: 'Universitas Internasional Semen Indonesia',
      degree: 'Bachelor of Information Systems',
      field: 'Information Systems',
      startDate: date('2021-09-01'),
      endDate: date('2025-09-30'),
      description:
        'GPA 3.38 / 4.00. Relevant courses include Web & Mobile Programming, ERP, Database Management, Cloud Computing, Machine Learning, Data Mining, IT Project Management, IT Audit, Risk Management, and Decision Support Systems.',
    },
  });

  await prisma.certificate.createMany({
    data: [
      {
        title: 'IELTS',
        issuer: 'British Council',
        issuedAt: date('2025-01-01'),
      },
      {
        title: 'Oracle Cloud Computing',
        issuer: 'Oracle',
        issuedAt: date('2025-01-01'),
      },
      {
        title: 'Public Speaking',
        issuer: 'Public Speaking Training',
        issuedAt: date('2022-01-01'),
      },
    ],
  });

  await prisma.siteSetting.createMany({
    data: [
      { key: 'site.ownerName', value: admin.name },
      { key: 'site.phone', value: '+6281234896757' },
      { key: 'site.email', value: admin.email },
      { key: 'site.location', value: 'Surabaya, Jawa Timur' },
      {
        key: 'site.linkedin',
        value: 'https://www.linkedin.com/in/nurfachrialisnanpahlevi',
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    if (isPrismaErrorCode(error, 'P2021')) {
      console.error(
        'Database tables are missing. Run `npm run prisma:migrate` before `npm run prisma:seed`.',
      );
      await prisma.$disconnect();
      process.exit(1);
    }

    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
