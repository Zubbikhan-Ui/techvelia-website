import { pageSeo } from "@/lib/site-url";
import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { AboutSection } from "@/components/AboutSection";
import { ProcessSection } from "@/components/ProcessSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { ValuesIndustriesSection } from "@/components/ValuesIndustriesSection";
import { VisionSection } from "@/components/VisionSection";
import { ContactSection } from "@/components/ContactSection";
import { InsightsSection } from "@/components/InsightsSection";

export const metadata = pageSeo("/");

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SolutionsSection />
      <PortfolioSection />
      <WhyChooseSection />
      <ValuesIndustriesSection />
      <ProcessSection />
      <VisionSection />
      <ContactSection />
      <InsightsSection />
    </>
  );
}
