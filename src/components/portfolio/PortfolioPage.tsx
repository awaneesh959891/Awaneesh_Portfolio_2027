import { useEffect } from "react";
import type { PortfolioData, SectionKey } from "@/types/portfolio";
import {
  AmbientAurora,
  CustomMagneticCursor,
  ScrollProgressBar,
} from "@/components/motion/MotionPrimitives";
import { Navbar } from "@/components/portfolio/Navbar";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { MarqueeStatsSection } from "@/components/portfolio/MarqueeStatsSection";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { SkillsSection } from "@/components/portfolio/SkillsSection";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import {
  ServicesSection,
  TestimonialsSection,
} from "@/components/portfolio/ServicesTestimonialsSection";
import { BlogSection } from "@/components/portfolio/BlogSection";
import { ContactSection, Footer } from "@/components/portfolio/ContactFooterSection";
import { portfolioApi } from "@/lib/api";

interface PortfolioPageProps {
  data: PortfolioData;
  activeMode: "dark" | "light";
  onToggleMode: () => void;
  onNavigateAdmin: () => void;
}

export function PortfolioPage({
  data,
  activeMode,
  onToggleMode,
  onNavigateAdmin,
}: PortfolioPageProps) {
  useEffect(() => {
    document.title = data.site.siteTitle || "Portfolio";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", data.site.metaDescription || "");
    }
  }, [data.site.siteTitle, data.site.metaDescription]);

  useEffect(() => {
    const key = "portfolio_view_tracked_session";
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, "1");
      portfolioApi.trackEvent("page_view");
    }
  }, []);

  const renderSection = (id: SectionKey) => {
    switch (id) {
      case "hero":
        return <HeroSection key={id} data={data} />;
      case "marquee":
        return <MarqueeStatsSection key={id} data={data} />;
      case "about":
        return <AboutSection key={id} data={data} />;
      case "skills":
        return <SkillsSection key={id} data={data} />;
      case "projects":
        return <ProjectsSection key={id} data={data} />;
      case "experience":
        return <ExperienceSection key={id} data={data} />;
      case "services":
        return <ServicesSection key={id} data={data} />;
      case "testimonials":
        return <TestimonialsSection key={id} data={data} />;
      case "blog":
        return <BlogSection key={id} data={data} />;
      case "contact":
        return <ContactSection key={id} data={data} />;
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen">
      <ScrollProgressBar />
      <AmbientAurora
        enabled={data.theme.ambientGlow}
        intensity={data.theme.animationIntensity}
      />
      <CustomMagneticCursor enabled={data.theme.customCursor} />

      <Navbar
        data={data}
        activeMode={activeMode}
        onToggleMode={onToggleMode}
        onNavigateAdmin={onNavigateAdmin}
      />

      <main>
        {data.sections
          .filter((sec) => sec.visible)
          .map((sec) => renderSection(sec.id))}
      </main>

      <Footer data={data} onNavigateAdmin={onNavigateAdmin} />
    </div>
  );
}
