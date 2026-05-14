import {
  SiDocker,
  SiGithubactions,
  SiLaravel,
  SiNestjs,
  SiNextdotjs,
  SiPrisma,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import {
  TbApi,
  TbAutomation,
  TbChartLine,
  TbDatabase,
  TbNetwork,
  TbSearch,
  TbSettings,
} from "react-icons/tb";
import type { IconType } from "react-icons";
import {
  blogPosts,
  experiences,
  metrics,
  processSteps,
  projects,
  services,
  site,
  skills,
  techStack,
} from "@/constants/site";
import { SectionHeader } from "./section-header";

const skillIcons = {
  api: TbApi,
  database: TbDatabase,
  docker: SiDocker,
  erp: TbSettings,
  githubActions: SiGithubactions,
  laravel: SiLaravel,
  nestjs: SiNestjs,
  nextjs: SiNextdotjs,
  oracle: TbDatabase,
  pipeline: TbAutomation,
  prisma: SiPrisma,
  react: SiReact,
  search: TbSearch,
  sqlite: SiSqlite,
  tailwind: SiTailwindcss,
  typescript: SiTypescript,
  workflow: TbNetwork,
} satisfies Record<string, IconType>;

type SkillIconName = keyof typeof skillIcons;

function SkillIcon({ name }: { name: string }) {
  const Icon = skillIcons[name as SkillIconName] ?? TbSettings;

  return <Icon aria-hidden="true" className="h-5 w-5" />;
}

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative z-10 flex min-h-[calc(100vh-76px)] items-center px-4 py-20 sm:px-8"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-xs font-bold uppercase tracking-[0.08em] text-secondary-100">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-secondary shadow-[0_0_18px_#F5B73E]"
            />
            Available for work
          </p>

          <h1
            id="hero-title"
            className="mt-6 max-w-5xl text-[clamp(3.4rem,8vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-white"
          >
            Building clean, scalable digital products.
          </h1>

          <p className="mt-6 max-w-2xl text-[clamp(1.05rem,1.5vw,1.25rem)] leading-8 text-white/60">
            Fullstack developer focused on clean code, maintainable
            architecture, and modern web applications with Next.js, NestJS,
            TypeScript, Docker, and CI/CD.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="bounce-animation rounded-full border border-white/80 bg-gradient-to-br from-white to-secondary-100 px-6 py-4 text-sm font-bold text-black shadow-[0_16px_50px_rgba(245,220,192,0.18)]"
            >
              View Projects
            </a>
            <a
              href={`mailto:${site.email}`}
              className="bounce-animation rounded-full border border-white/15 bg-white/5 px-6 py-4 text-sm font-bold text-white"
            >
              Contact Me
            </a>
          </div>
        </div>

        <aside className="hero-orbit surface-card min-h-[420px] overflow-hidden p-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgba(99,147,255,0.22),transparent_32%)]" />
          <div className="relative mx-auto mt-6 flex h-[320px] max-w-[360px] items-center justify-center">
            <div className="orbit-ring orbit-ring--outer" />
            <div className="orbit-ring orbit-ring--inner" />
            <div className="planet-core">
              <div className="planet-shine" />
            </div>
            <span className="orbit-dot orbit-dot--one" />
            <span className="orbit-dot orbit-dot--two" />
            <span className="orbit-dot orbit-dot--three" />
          </div>
          <div className="relative rounded-2xl border border-white/10 bg-black/20 p-4 text-center backdrop-blur">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary-100">
              Portfolio CMS
            </p>
            <p className="mt-2 text-sm leading-6 text-white/65">
              Built as a practice ground for readable code, reusable modules,
              and maintainable fullstack architecture.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

export function TechStackStrip() {
  return (
    <section
      id="skills"
      aria-labelledby="tech-stack-title"
      className="relative z-10 px-4 pb-20 sm:px-8"
    >
      <div className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-white/[0.045] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary-100">
            Trusted Stack
          </p>
          <h2 id="tech-stack-title" className="sr-only">
            Trusted technology stack
          </h2>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {techStack.map((tech) => (
            <span
              key={tech.name}
              className="tech-chip rounded-full border border-white/10 bg-white/[0.075] px-4 py-3 text-sm font-semibold text-white"
            >
              <SkillIcon name={tech.icon} />
              {tech.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="relative z-10 px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Selected Work"
          title="Practical systems for real workflows."
          description="A compact showcase of products, dashboards, and operational tools from academic, business, and travel domains."
        />

        <div className="grid gap-4 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className={`surface-card min-h-[280px] p-6 ${
                index === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary-100">
                {project.type}
              </p>
              <h3 className="mt-5 text-2xl font-semibold text-white">
                {project.title}
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/55">
                {project.description}
              </p>
              <p className="mt-8 text-sm font-semibold text-white/80">
                {project.stack}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MetricsSection() {
  return (
    <section className="relative z-10 px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Metrics"
          title="Real-world impact, backed by practical delivery."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {metrics.map((metric) => (
            <article
              key={metric.label}
              className="surface-card metric-card min-h-[250px] p-7 text-center"
            >
              <p className="text-[clamp(3rem,6vw,4.5rem)] font-extrabold tracking-[-0.04em] text-white">
                {metric.value}
              </p>
              <h3 className="mt-4 text-lg font-semibold text-white">
                {metric.label}
              </h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-white/50">
                {metric.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section className="relative z-10 px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Capabilities"
          title="From interface to infrastructure."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => (
            <article key={skill.title} className="surface-card p-5">
              <h3 className="text-lg font-semibold text-white">
                {skill.title}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item.name}
                    className="tech-chip rounded-full border border-white/10 px-3 py-2 text-xs font-semibold text-white/70"
                  >
                    <SkillIcon name={item.icon} />
                    {item.name}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="relative z-10 px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Services"
          title="Our Services & Capabilities"
          description="A focused set of skills for turning ideas, data, and business workflows into clean digital products."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="surface-card p-4">
              <div className="service-preview mb-5 h-40 rounded-[1.1rem] border border-white/10 bg-white/[0.035] p-4">
                <ServicePreview variant={service.preview} />
              </div>
              <h3 className="text-xl font-semibold text-white">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/55">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicePreview({ variant }: { variant: string }) {
  if (variant === "modules") {
    return (
      <div className="grid h-full grid-cols-[0.8fr_1.2fr] gap-3">
        <div className="rounded-xl border border-white/10 bg-black/20 p-3">
          <TbDatabase className="h-6 w-6 text-secondary-100" />
          <div className="mt-8 h-2 rounded bg-white/15" />
          <div className="mt-2 h-2 w-2/3 rounded bg-white/10" />
        </div>
        <div className="rounded-xl border border-white/10 bg-black/20 p-3">
          <TbApi className="h-6 w-6 text-tertiary-300" />
          <div className="mt-8 grid gap-2">
            <span className="h-2 rounded bg-white/15" />
            <span className="h-2 rounded bg-white/10" />
            <span className="h-2 w-3/4 rounded bg-white/10" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === "workflow") {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="relative h-28 w-full max-w-[260px]">
          <span className="workflow-node left-0 top-8">Input</span>
          <span className="workflow-node left-1/2 top-0 -translate-x-1/2">
            Validate
          </span>
          <span className="workflow-node right-0 top-8">Ship</span>
          <span className="workflow-line left-[22%] top-[45%] w-[30%] rotate-[-22deg]" />
          <span className="workflow-line right-[22%] top-[45%] w-[30%] rotate-[22deg]" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-end gap-3">
      <TbChartLine className="h-8 w-8 text-secondary-100" />
      <div className="grid grid-cols-4 items-end gap-2">
        <span className="h-12 rounded-t bg-secondary/80" />
        <span className="h-20 rounded-t bg-tertiary/70" />
        <span className="h-16 rounded-t bg-white/30" />
        <span className="h-28 rounded-t bg-secondary/60" />
      </div>
    </div>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 px-4 py-20 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary-100">
            Experience
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white md:text-5xl">
            Working close to users, data, and delivery.
          </h2>
        </div>

        <div className="space-y-4">
          {experiences.map((experience) => (
            <article key={experience.company} className="surface-card p-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {experience.role}
                  </h3>
                  <p className="mt-1 text-sm text-secondary-100">
                    {experience.company}
                  </p>
                </div>
                <p className="text-sm text-white/45">{experience.period}</p>
              </div>
              <p className="mt-4 text-sm leading-7 text-white/55">
                {experience.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="relative z-10 px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Method"
          title="A simple build process that keeps complexity visible."
        />
        <div className="grid gap-3 md:grid-cols-4">
          {processSteps.map((step, index) => (
            <div key={step} className="surface-card p-5">
              <p className="text-sm font-bold text-secondary-100">
                0{index + 1}
              </p>
              <h3 className="mt-4 text-lg font-semibold text-white">{step}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogSection() {
  return (
    <section id="blog" className="relative z-10 px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Writing"
          title="Notes on building maintainable software."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {blogPosts.map((post) => (
            <article key={post.title} className="surface-card p-6">
              <h3 className="text-xl font-semibold text-white">{post.title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/55">
                {post.description}
              </p>
              <p className="mt-6 text-sm font-semibold text-secondary-100">
                Coming soon
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="relative z-10 px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-white/[0.055] p-8 text-center md:p-14">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary-100">
          Contact
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold text-white md:text-5xl">
          Have a product, dashboard, or internal system to shape?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/55">
          I enjoy turning messy workflows into clear interfaces, clean APIs, and
          maintainable systems.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="bounce-animation mt-8 inline-flex rounded-full bg-white px-6 py-4 text-sm font-bold text-black"
        >
          Start a conversation
        </a>
      </div>
    </section>
  );
}
