import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PortfolioSection } from "@/components/PortfolioSection";
import { pageSeo } from "@/lib/site-url";

export const metadata: Metadata = {
  ...pageSeo("/case-studies"),
  title: "Case Studies | Techvelia",
  description: "Explore real websites and digital platforms from the Techvelia portfolio.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero eyebrow="Selected Work" title="Case Studies"
        description="Explore our websites and digital platforms, from online stores to learning and logistics."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Case Studies" }]} />
      <PortfolioSection showAll />
    </>
  );
}
