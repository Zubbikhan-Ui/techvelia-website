import { pageSeo } from "@/lib/site-url";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { AboutSection } from "@/components/AboutSection";
import { ProcessSection } from "@/components/ProcessSection";
import { TechnologiesSection } from "@/components/TechnologiesSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { VisionSection } from "@/components/VisionSection";
import { ChevronRightIcon } from "@/components/Icons";

export const metadata: Metadata = {
  ...pageSeo("/about"),
  title: "About Techvelia Marketing — Web Development & Digital Growth Studio",
  description:
    "Meet Techvelia Marketing — a web development-led agency engineering high-speed Next.js websites, WordPress & Elementor platforms, LMS portals, Technical SEO, and conversion growth.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Techvelia Marketing"
        title={
          <>
            Web Engineering First.
            <br />
            Digital Growth Built In.
          </>
        }
        description="We unite clean web development, UI/UX design systems, Technical SEO, and conversion marketing under one roof — replacing slow templates with fast websites built to rank and scale."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
      >
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/contact" className="tv-btn-pill">
            Start Your Web Project
            <span className="tv-btn-pill__icon">
              <ChevronRightIcon />
            </span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/22 text-white font-display text-[0.86rem] font-semibold uppercase tracking-[0.08em] hover:bg-white/10 transition-colors"
          >
            Explore Web &amp; Growth Services &rarr;
          </Link>
        </div>
      </PageHero>

      <AboutSection isStandalone />
      <ProcessSection />
      <div className="mt-24">
        <TechnologiesSection />
        <WhyChooseSection />
      </div>
      <div className="pb-14 bg-white">
        <VisionSection />
      </div>
    </>
  );
}
