import { BackgroundAccents } from "@/components/home/BackgroundAccents";
import { BackToTop } from "@/components/home/BackToTop";
import { TopNav } from "@/components/home/TopNav";
import { CAPABILITIES, NAV_ITEMS, SKILL_GROUPS } from "@/components/home/constants";
import { AboutSection } from "@/components/home/sections/AboutSection";
import { ContactSection } from "@/components/home/sections/ContactSection";
import { JourneySection } from "@/components/home/sections/JourneySection";
import { OverviewSection } from "@/components/home/sections/OverviewSection";
import { ProjectsSection } from "@/components/home/sections/ProjectsSection";
import { StackSection } from "@/components/home/sections/StackSection";
import { education, employers, portfolioData, projects } from "@/lib/portfolio-data";

export default function HomePage() {
  return (
    <div
      id='top'
      className='relative min-h-screen overflow-x-clip bg-gradient-to-b from-[#030712] via-[#020617] to-[#020617] text-white'
    >
      <BackgroundAccents />
      <TopNav
        name={portfolioData.name}
        navItems={NAV_ITEMS}
        contact={portfolioData.contact}
      />
      <main className='relative z-10'>
        <OverviewSection data={portfolioData} capabilities={CAPABILITIES} />
        <ProjectsSection projects={projects} />
        <StackSection groups={SKILL_GROUPS} />
        <JourneySection employers={employers} projects={projects} education={education} />
        <AboutSection />
        <ContactSection data={portfolioData} />
      </main>
      <BackToTop />
    </div>
  );
}
