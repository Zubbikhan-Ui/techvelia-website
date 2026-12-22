import { pageSeo } from "@/lib/site-url";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ArrowRightIcon, ChevronRightIcon } from "@/components/Icons";
import { CASE_STUDIES, SERVICES } from "@/data/marketing";

export const metadata: Metadata = {
  ...pageSeo("/case-studies"),
  title: "Web & Growth Case Studies — Next.js, WordPress, LMS & SEO",
  description:
    "Explore Techvelia Marketing's web development and growth blueprints across Next.js multi-page sites, lean WordPress & Elementor builds, LMS portals, Technical SEO, and CRO landing funnels.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Web & Growth Case Studies"
        title={
          <>
            Web Platforms Engineered
            <br />
            For Speed &amp; Conversion
          </>
        }
        description="See the challenge-to-architecture blueprints behind our Next.js builds, WordPress & Elementor redesigns, LMS course portals, Technical SEO architectures, and CRO landing funnels."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Case Studies" },
        ]}
      >
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/contact" className="tv-btn-pill">
            Request Your Growth Blueprint
            <span className="tv-btn-pill__icon">
              <ChevronRightIcon />
            </span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/22 text-white font-display text-[0.86rem] font-semibold uppercase tracking-[0.08em] hover:bg-white/10 transition-colors"
          >
            Explore All 9 Services &rarr;
          </Link>
        </div>
      </PageHero>

      <section className="pt-20 pb-32 max-[960px]:pb-24 bg-white">
        <div className="tv-container grid gap-12">
          {CASE_STUDIES.map((cs, idx) => {
            const linkedService = SERVICES[cs.serviceSlug];
            const isEven = idx % 2 === 1;

            return (
              <ScrollReveal
                key={cs.slug}
                className="bg-tv-surface border border-tv-navy/8 rounded-[30px] overflow-hidden shadow-card"
              >
                <article
                  id={cs.slug}
                  className="grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] max-[960px]:grid-cols-1 items-stretch"
                >
                  <div
                    className={`relative min-h-[340px] max-[640px]:min-h-[250px] ${
                      isEven ? "min-[961px]:order-2" : ""
                    }`}
                  >
                    <Image
                      src={cs.image}
                      alt={cs.imageAlt}
                      width={1100}
                      height={825}
                      sizes="(max-width: 960px) 100vw, 560px"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute left-5 bottom-5 right-5 bg-tv-navy/88 backdrop-blur-md text-white rounded-2xl p-4 flex items-center justify-between gap-4 border border-white/14">
                      <div>
                        <span className="block text-[0.72rem] uppercase tracking-[0.14em] text-tv-blue-light font-bold">
                          {cs.clientType}
                        </span>
                        <strong className="font-display text-[1.05rem]">
                          {cs.metricLabel}
                        </strong>
                      </div>
                      <span className="px-3.5 py-1.5 rounded-full bg-tv-blue font-display text-[0.82rem] font-bold shrink-0">
                        {cs.headlineMetric}
                      </span>
                    </div>
                  </div>

                  <div className="p-10 max-[640px]:p-6 flex flex-col justify-between bg-white">
                    <div>
                      <span className="inline-block text-[0.74rem] font-bold uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-tv-blue-soft text-tv-blue mb-3">
                        {cs.category}
                      </span>
                      <h2 className="font-display text-[clamp(1.45rem,2.4vw,2rem)] font-bold text-tv-heading leading-[1.2] mb-4">
                        {cs.title}
                      </h2>

                      <div className="mb-5">
                        <h3 className="font-display text-[0.82rem] font-bold uppercase tracking-[0.12em] text-tv-muted mb-1.5">
                          The Challenge
                        </h3>
                        <p className="text-[0.95rem] text-tv-body">
                          {cs.challenge}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 max-[640px]:grid-cols-1 gap-5 mb-7">
                        <div className="bg-tv-surface rounded-2xl p-5 border border-tv-navy/6">
                          <h3 className="font-display text-[0.8rem] font-bold uppercase tracking-[0.12em] text-tv-blue mb-2.5">
                            Our Execution Strategy
                          </h3>
                          <ul className="grid gap-2 text-[0.88rem] text-tv-heading">
                            {cs.strategy.map((st) => (
                              <li key={st} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-tv-blue mt-2 shrink-0" />
                                <span>{st}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-tv-surface rounded-2xl p-5 border border-tv-navy/6">
                          <h3 className="font-display text-[0.8rem] font-bold uppercase tracking-[0.12em] text-tv-navy mb-2.5">
                            Measurable Impact
                          </h3>
                          <ul className="grid gap-2 text-[0.88rem] text-tv-heading">
                            {cs.impact.map((imp) => (
                              <li key={imp} className="flex items-start gap-2">
                                <svg
                                  width="15"
                                  height="15"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.6"
                                  className="text-tv-blue mt-1 shrink-0"
                                >
                                  <polyline points="20 6 9 17 4 12" />
                                </svg>
                                <span>{imp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="pt-5 border-t border-tv-navy/8 flex flex-wrap items-center justify-between gap-4">
                      <Link
                        href={`/contact?service=${encodeURIComponent(
                          linkedService.serviceOption
                        )}`}
                        className="tv-btn-pill"
                      >
                        Apply This Playbook
                        <span className="tv-btn-pill__icon">
                          <ChevronRightIcon />
                        </span>
                      </Link>
                      <Link
                        href={`/services/${cs.serviceSlug}`}
                        className="inline-flex items-center gap-1.5 font-display text-[0.84rem] font-bold uppercase tracking-[0.1em] text-tv-blue hover:text-tv-navy transition-colors"
                      >
                        Explore {linkedService.shortTitle}{" "}
                        <ArrowRightIcon size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
