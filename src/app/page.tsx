import { pageSeo } from "@/lib/site-url";
import { TechnologiesSection } from "@/components/TechnologiesSection";
import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ValuesIndustriesSection } from "@/components/ValuesIndustriesSection";
import { ContactSection } from "@/components/ContactSection";
import { InsightsSection } from "@/components/InsightsSection";

export const metadata = pageSeo("/");

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SolutionsSection />
      <TechnologiesSection />
      <PortfolioSection />
      <ProcessSection />
      <ValuesIndustriesSection />
      <ContactSection />
      <InsightsSection />
    </>
  );
}
