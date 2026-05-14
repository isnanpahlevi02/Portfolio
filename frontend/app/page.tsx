import { PublicNavbar } from "@/components/layout/public-navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import {
  BlogSection,
  CtaSection,
  ExperienceSection,
  HeroSection,
  MetricsSection,
  ProcessSection,
  ProjectsSection,
  ServicesSection,
  SkillsSection,
  TechStackStrip,
} from "@/features/home/components/home-sections";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070707] text-white">
      <div aria-hidden="true" className="ambient-background" />
      <div aria-hidden="true" className="ambient-glow" />
      <div aria-hidden="true" className="ambient-grid" />
      <PublicNavbar />
      <HeroSection />
      <TechStackStrip />
      <MetricsSection />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <ProcessSection />
      <ServicesSection />
      <BlogSection />
      <CtaSection />
      <SiteFooter />
    </main>
  );
}
