import { pageSeo } from "@/lib/site-url";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ProcessSection } from "@/components/ProcessSection";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ArrowRightIcon, ChevronRightIcon, ServiceIcon } from "@/components/Icons";
import { ALL_SERVICES } from "@/data/marketing";

export const metadata: Metadata = {
  ...pageSeo("/services"),
  title: "Web Development, WordPress, LMS & Digital Growth Services",
  description:
    "Explore all 9 Techvelia Marketing services led by Custom Web Development, Next.js, WordPress & Elementor, LMS Portals, Technical & Local SEO, CRO, UI/UX Branding & Paid Ads.",
};

const GROUPS = [
  {
    key: "web" as const,
    eyebrow: "Web Development & Portals",
    title: "Custom Websites, WordPress & Branded LMS Portals",
    subtitle:
      "Fast, mobile-first web engineering in Next.js, WordPress & Elementor Pro, e-commerce, and LMS portals targeting 95+ Lighthouse Performance and optimized for Core Web Vitals.",
  },
  {
    key: "growth" as const,
    eyebrow: "Technical SEO & Conversion",
    title: "Search Architecture, CRO Strategy & Landing Funnels",
    subtitle:
      "Turn high-speed websites into steady lead engines with Technical & Local SEO, schema markup, GA4 tracking, and conversion-aligned traffic.",
  },
  {
    key: "brand" as const,
    eyebrow: "UI Design, Content & Care",
    title: "Web UI Systems, Copywriting & Ongoing Site Maintenance",
    subtitle:
      "Stand out across every screen with digital brand systems, persuasive web copy, cohesive social assets, and dependable monthly maintenance.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Web & Growth Services"
        title={
          <>
            Web Development First.
            <br />
            Built to Rank &amp; Convert.
          </>
        }
        description="From custom Next.js builds, WordPress & Elementor, and LMS portals to Technical SEO, conversion copywriting, and traffic funnels — every piece engineered to work as one system."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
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
            href="/case-studies"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/22 text-white font-display text-[0.86rem] font-semibold uppercase tracking-[0.08em] hover:bg-white/10 transition-colors"
          >
            See Web Case Studies &rarr;
          </Link>
        </div>
      </PageHero>

      {GROUPS.map((group, groupIdx) => {
        const groupServices = ALL_SERVICES.filter(
          (s) => s.category === group.key
        );

        return (
          <section
            key={group.key}
            className={`py-20 ${
              groupIdx % 2 === 1
                ? "bg-tv-surface border-y border-tv-navy/8"
                : "bg-white"
            }`}
          >
            <div className="tv-container">
              <ScrollReveal className="max-w-[760px] mb-12">
                <div className="tv-eyebrow">{group.eyebrow}</div>
                <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.15] text-tv-heading mb-3">
                  {group.title}
                </h2>
                <p className="text-[1.02rem] text-tv-body">{group.subtitle}</p>
              </ScrollReveal>

              <div className="grid grid-cols-3 max-[1120px]:grid-cols-2 max-[640px]:grid-cols-1 gap-7">
                {groupServices.map((service) => (
                  <ScrollReveal key={service.slug} className="flex">
                    <article className="group w-full bg-white border border-tv-navy/8 rounded-[26px] overflow-hidden shadow-card flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_55px_rgba(1,13,36,0.1)]">
                      <Link
                        href={`/services/${service.slug}`}
                        className="relative h-[210px] overflow-hidden block"
                      >
                        <Image
                          src={service.image}
                          alt={service.imageAlt}
                          width={1100}
                          height={825}
                          sizes="(max-width: 640px) 100vw, (max-width: 1120px) 50vw, 33vw"
                          className="w-full h-full object-cover transition-transform duration-550 group-hover:scale-106"
                        />
                        <span className="absolute left-4 bottom-4 w-12 h-12 rounded-2xl bg-tv-blue text-white inline-flex items-center justify-center shadow-blue">
                          <ServiceIcon name={service.iconName} />
                        </span>
                      </Link>

                      <div className="p-7 flex flex-col flex-1">
                        <h3 className="font-display text-[1.34rem] font-bold text-tv-heading leading-[1.25] mb-3">
                          <Link
                            href={`/services/${service.slug}`}
                            className="hover:text-tv-blue transition-colors"
                          >
                            {service.shortTitle}
                          </Link>
                        </h3>
                        <p className="text-[0.93rem] text-tv-body mb-5">
                          {service.desc}
                        </p>

                        <ul className="grid gap-2 mb-6 flex-1">
                          {service.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2.5 text-[0.88rem] text-tv-heading"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-tv-blue mt-2 shrink-0" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="pt-4 border-t border-tv-navy/8 flex items-center justify-between gap-3">
                          <Link
                            href={`/services/${service.slug}`}
                            className="inline-flex items-center gap-2 font-display text-[0.82rem] font-bold uppercase tracking-[0.1em] text-tv-blue hover:text-tv-navy transition-colors"
                          >
                            Full Service Page <ArrowRightIcon size={14} />
                          </Link>
                          <Link
                            href={`/contact?service=${encodeURIComponent(service.serviceOption)}`}
                            className="text-[0.82rem] font-semibold text-tv-muted hover:text-tv-heading transition-colors"
                          >
                            Get Quote
                          </Link>
                        </div>
                      </div>
                    </article>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <div className="pt-10 pb-32 max-[960px]:pb-24 bg-white">
        <ProcessSection />
      </div>
    </>
  );
}
