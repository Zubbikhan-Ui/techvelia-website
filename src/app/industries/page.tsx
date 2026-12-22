import { pageSeo } from "@/lib/site-url";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  ArrowRightIcon,
  ChevronRightIcon,
  IndustryIcon,
  ValueIcon,
} from "@/components/Icons";
import { CORE_VALUES, INDUSTRY_SECTORS } from "@/data/marketing";

export const metadata: Metadata = {
  ...pageSeo("/industries"),
  title: "Industries We Build For — Custom Websites, WordPress, LMS & SEO",
  description:
    "See how Techvelia Marketing builds high-speed websites, storefronts, LMS portals, and SEO growth systems for e-commerce, academies, B2B firms, hospitality, clinics, and real estate.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries We Build For"
        title={
          <>
            Custom Websites &amp; Growth
            <br />
            Across High-Intent Sectors
          </>
        }
        description="Every industry has a distinct buyer journey. We engineer custom Next.js websites, WordPress & Elementor builds, e-commerce stores, and LMS portals paired with SEO built for your market."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries" },
        ]}
      >
        <Link href="/contact" className="tv-btn-pill">
          Start Your Industry Build
          <span className="tv-btn-pill__icon">
            <ChevronRightIcon />
          </span>
        </Link>
      </PageHero>

      {/* Rich Marketing Sector Cards */}
      <section className="py-24 max-[960px]:py-16 bg-white">
        <div className="tv-container">
          <ScrollReveal className="max-w-[740px] mb-14">
            <div className="tv-eyebrow">Sector Marketing Playbooks</div>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.15] text-tv-heading">
              Web Engineering + Growth Channels Built for Your Market
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-3 max-[1120px]:grid-cols-2 max-[640px]:grid-cols-1 gap-7">
            {INDUSTRY_SECTORS.map((sector) => (
              <ScrollReveal key={sector.label} className="flex">
                <article className="w-full bg-white border border-tv-navy/8 rounded-[24px] p-7 shadow-card flex flex-col hover:-translate-y-1 hover:border-tv-blue/30 transition-all">
                  <div className="inline-flex items-center gap-2.5 self-start px-3.5 py-1.5 rounded-full bg-tv-blue-soft text-tv-blue font-display text-[0.8rem] font-bold mb-4">
                    <IndustryIcon name={sector.iconName} />
                    <span>Growth Playbook</span>
                  </div>

                  <h3 className="font-display text-[1.32rem] font-bold text-tv-heading mb-2.5">
                    {sector.label}
                  </h3>
                  <p className="text-[0.92rem] text-tv-body mb-5">
                    {sector.summary}
                  </p>

                  <div className="grid gap-3.5 mb-6 flex-1">
                    <div className="bg-tv-surface rounded-2xl p-4 border border-tv-navy/6">
                      <span className="block text-[0.72rem] font-bold uppercase tracking-[0.12em] text-tv-blue mb-2">
                        Web &amp; Conversion Stack
                      </span>
                      <ul className="grid gap-1.5 text-[0.85rem] text-tv-heading">
                        {sector.webStack.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-tv-blue shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-tv-surface rounded-2xl p-4 border border-tv-navy/6">
                      <span className="block text-[0.72rem] font-bold uppercase tracking-[0.12em] text-tv-navy mb-2">
                        Traffic &amp; Brand Stack
                      </span>
                      <ul className="grid gap-1.5 text-[0.85rem] text-tv-heading">
                        {sector.growthStack.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-tv-navy shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-tv-navy/8 flex items-center justify-between gap-2">
                    <Link
                      href={`/services/${sector.primaryService}`}
                      className="inline-flex items-center gap-2 font-display text-[0.82rem] font-bold uppercase tracking-[0.1em] text-tv-blue hover:text-tv-navy transition-colors"
                    >
                      Recommended Service <ArrowRightIcon size={14} />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8 Core Values Full Grid */}
      <section className="pt-20 pb-32 max-[960px]:pb-24 bg-tv-surface border-t border-tv-navy/8">
        <div className="tv-container">
          <ScrollReveal className="max-w-[740px] mx-auto text-center mb-14">
            <div className="tv-eyebrow tv-eyebrow--center">Our Core Values</div>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.15] text-tv-heading">
              Eight Principles Behind Every Campaign &amp; Website
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-4 max-[1120px]:grid-cols-2 max-[640px]:grid-cols-1 gap-6">
            {CORE_VALUES.map((val) => (
              <ScrollReveal key={val.num} className="flex">
                <article className="group w-full bg-white border border-tv-navy/8 rounded-[24px] py-8 px-6 relative shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-tv-blue/30">
                  <span className="absolute top-6 right-6 font-display text-[0.84rem] font-bold text-tv-muted">
                    {val.num}
                  </span>
                  <div className="w-14 h-14 rounded-2xl bg-tv-surface text-tv-blue inline-flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-tv-blue group-hover:text-white">
                    <ValueIcon name={val.iconName} />
                  </div>
                  <h3 className="font-display text-[1.22rem] font-bold text-tv-heading mb-2.5">
                    {val.title}
                  </h3>
                  <p className="text-[0.92rem] text-tv-body leading-[1.65]">
                    {val.desc}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
