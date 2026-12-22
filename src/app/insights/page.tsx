import { pageSeo } from "@/lib/site-url";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { InsightsSection } from "@/components/InsightsSection";

export const metadata: Metadata = {
  ...pageSeo("/insights"),
  title: "Web Development, Core Web Vitals & SEO Playbooks — Techvelia",
  description:
    "Engineering and growth guides from Techvelia Marketing on Next.js vs. WordPress/Elementor speed, LMS portals, landing page CRO, and Technical & Local SEO.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Techvelia Web Studio"
        title={
          <>
            Web Development, Speed
            <br />
            &amp; SEO Playbooks
          </>
        }
        description="Practical blueprints from our web engineers and SEO strategists on Core Web Vitals, Next.js vs. WordPress, LMS portals, and conversion landing pages."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insights" },
        ]}
      />

      <div className="pb-14 bg-white">
        <InsightsSection standalone />
      </div>
    </>
  );
}
