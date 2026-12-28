import type { Metadata } from "next";
import { PortfolioSection } from "@/components/PortfolioSection";
import { PageHero } from "@/components/PageHero";
import { pageSeo } from "@/lib/site-url";

export const metadata: Metadata = {
  ...pageSeo("/projects"),
  title: "Projects | Techvelia",
  description: "Explore Techvelia website and digital platform projects.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero eyebrow="Selected Work" title="Projects" description="Explore our websites and digital platforms."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]} />
      <PortfolioSection showAll />
    </>
  );
}
