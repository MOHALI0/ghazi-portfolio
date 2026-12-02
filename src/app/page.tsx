import portfolioJson from "@raqamat/portfolio-data.json";
import type { PortfolioData } from "@/types/portfolio";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CompetenciesSection } from "@/components/CompetenciesSection";
import { RaqamatShowcase } from "@/components/RaqamatShowcase";
import { NetworkLabsSection } from "@/components/NetworkLabsSection";
import { EducationSection } from "@/components/EducationSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

const data = portfolioJson as PortfolioData;

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F4F4F4] text-[#0F172A]">
      <Navbar
        name={data.identity.name}
        monogram={data.identity.monogram}
        liveDemoUrl={data.featuredProject.liveDemoUrl}
      />
      <main className="flex-1">
        <HeroSection
          identity={data.identity}
          liveDemoUrl={data.featuredProject.liveDemoUrl}
        />
        <CompetenciesSection
          identity={data.identity}
          pillars={data.competencyPillars}
        />
        <RaqamatShowcase project={data.featuredProject} />
        <NetworkLabsSection labs={data.networkLabs} />
        <EducationSection milestones={data.educationAndMilestones} />
        <ContactSection
          identity={data.identity}
          liveDemoUrl={data.featuredProject.liveDemoUrl}
        />
      </main>
      <Footer
        identity={data.identity}
        liveDemoUrl={data.featuredProject.liveDemoUrl}
      />
    </div>
  );
}
