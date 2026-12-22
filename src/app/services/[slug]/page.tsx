import { pageSeo } from "@/lib/site-url";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRightIcon, ChevronRightIcon } from "@/components/Icons";
import {
  ALL_SERVICE_SLUGS,
  ALL_SERVICES,
  SERVICES,
  type ServiceSlug,
} from "@/data/marketing";

export function generateStaticParams() {
  return ALL_SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES[slug as ServiceSlug];
  if (!service) return { title: "Service Not Found" };

  return {
    ...pageSeo(`/services/${service.slug}`),
    title: service.seoTitle,
    description: service.seoDescription,
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `https://www.techvelia.com/services/${service.slug}`,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES[slug as ServiceSlug];
  if (!service) notFound();

  const relatedServices = ALL_SERVICES.filter(
    (s) => s.slug !== service.slug
  )
    .sort((a, b) =>
      a.category === service.category ? -1 : b.category === service.category ? 1 : 0
    )
    .slice(0, 3);

  const contactHref = `/contact?service=${encodeURIComponent(
    service.serviceOption
  )}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription,
    provider: {
      "@type": "ProfessionalService",
      name: "Techvelia Marketing",
      url: "https://www.techvelia.com",
    },
    areaServed: "Worldwide",
    url: `https://www.techvelia.com/services/${service.slug}`,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />

      <PageHero
        eyebrow={`Techvelia Marketing · ${service.categoryLabel}`}
        title={service.title}
        description={service.desc}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.shortTitle },
        ]}
      >
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href={contactHref} className="tv-btn-pill">
            Request Free Audit &amp; Quote
            <span className="tv-btn-pill__icon">
              <ChevronRightIcon />
            </span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/22 text-white font-display text-[0.86rem] font-semibold uppercase tracking-[0.08em] hover:bg-white/10 transition-colors"
          >
            All 9 Marketing Services
          </Link>
        </div>
      </PageHero>

      {/* Showcase Visual + Outcomes */}
      <section className="py-20 bg-white">
        <div className="tv-container grid grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] max-[960px]:grid-cols-1 items-center gap-12">
          <ScrollReveal className="rounded-[28px] overflow-hidden shadow-float border border-tv-navy/8">
            <Image
              src={service.image}
              alt={service.imageAlt}
              width={1100}
              height={825}
              priority
              sizes="(max-width: 960px) 100vw, 680px"
              className="w-full h-[410px] max-[640px]:h-[270px] object-cover"
            />
          </ScrollReveal>

          <ScrollReveal>
            <div className="tv-eyebrow">Why It Converts</div>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.16] text-tv-heading mb-4">
              {service.tagline}
            </h2>

            <div className="grid grid-cols-3 max-[640px]:grid-cols-1 gap-4 my-7">
              {service.outcomes.map((item) => (
                <div
                  key={item.label}
                  className="bg-tv-surface border border-tv-navy/8 rounded-[20px] p-5"
                >
                  <div className="font-counter text-[1.6rem] font-bold text-tv-blue leading-tight mb-1">
                    {item.metric}
                  </div>
                  <div className="text-[0.82rem] font-semibold text-tv-heading leading-snug">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-tv-surface rounded-[22px] p-6 border border-tv-navy/8">
              <h3 className="font-display text-[1.05rem] font-bold text-tv-heading mb-3">
                Best Fit For
              </h3>
              <ul className="grid gap-2">
                {service.idealFor.map((target) => (
                  <li
                    key={target}
                    className="flex items-start gap-2.5 text-[0.92rem] text-tv-body"
                  >
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      className="text-tv-blue mt-1 shrink-0"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{target}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Complete Deliverables Grid */}
      <section className="py-20 bg-tv-surface border-y border-tv-navy/8">
        <div className="tv-container">
          <ScrollReveal className="max-w-[740px] mb-12">
            <div className="tv-eyebrow">What&apos;s Included</div>
            <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.15] text-tv-heading">
              Complete Deliverables for {service.shortTitle}
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-2 max-[640px]:grid-cols-1 gap-4">
            {service.features.map((feat, idx) => (
              <ScrollReveal
                key={feat}
                className="bg-white rounded-[18px] p-5 border border-tv-navy/8 shadow-card flex items-start gap-3.5"
              >
                <span className="w-8 h-8 rounded-full bg-tv-blue-soft text-tv-blue font-display text-[0.8rem] font-bold inline-flex items-center justify-center shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-medium text-tv-heading text-[0.96rem] leading-snug pt-1">
                  {feat}
                </span>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Step Execution Roadmap */}
      <section className="py-20 bg-white">
        <div className="tv-container">
          <ScrollReveal className="tv-process-bg rounded-[32px] p-12 max-[640px]:p-7 text-white">
            <div className="text-center max-w-[680px] mx-auto mb-12">
              <div className="tv-eyebrow tv-eyebrow--dark tv-eyebrow--center">
                Execution Blueprint
              </div>
              <h2 className="font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-bold text-white">
                How We Execute {service.shortTitle}
              </h2>
            </div>

            <div className="grid grid-cols-3 max-[960px]:grid-cols-1 gap-7">
              {service.workflow.map((w) => (
                <div
                  key={w.step}
                  className="bg-white/6 border border-white/14 rounded-[22px] p-7"
                >
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-tv-blue text-white font-display font-bold text-[0.92rem] mb-4 shadow-blue">
                    {w.step}
                  </span>
                  <h3 className="font-display text-[1.22rem] font-bold text-white mb-2">
                    {w.title}
                  </h3>
                  <p className="text-[0.92rem] text-white/76">{w.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link href={contactHref} className="tv-btn-pill">
                Get Your Custom {service.shortTitle} Plan
                <span className="tv-btn-pill__icon">
                  <ChevronRightIcon />
                </span>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Service-Specific SEO FAQs */}
      <section className="py-12 bg-white">
        <div className="tv-container">
          <ScrollReveal className="max-w-[720px] mb-10">
            <div className="tv-eyebrow">Service FAQs</div>
            <h2 className="font-display text-[clamp(1.7rem,3vw,2.4rem)] font-bold text-tv-heading">
              Common Questions About {service.shortTitle}
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-2 max-[960px]:grid-cols-1 gap-6">
            {service.faqs.map((faq) => (
              <ScrollReveal
                key={faq.q}
                className="bg-tv-surface border border-tv-navy/8 rounded-[22px] p-7"
              >
                <h3 className="font-display text-[1.12rem] font-bold text-tv-heading mb-2.5">
                  {faq.q}
                </h3>
                <p className="text-[0.94rem] text-tv-body leading-[1.7]">
                  {faq.a}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="pt-12 pb-32 max-[960px]:pb-24 bg-white">
        <div className="tv-container">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <div className="tv-eyebrow">Compound Your Growth</div>
              <h2 className="font-display text-[clamp(1.7rem,3vw,2.4rem)] font-bold text-tv-heading">
                Related Marketing Services
              </h2>
            </div>
            <Link
              href="/services"
              className="font-display text-[0.88rem] font-bold uppercase tracking-[0.08em] text-tv-blue hover:underline underline-offset-4"
            >
              View All 9 Services &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-3 max-[960px]:grid-cols-2 max-[640px]:grid-cols-1 gap-6">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group bg-tv-surface border border-tv-navy/8 rounded-[22px] p-6 hover:bg-white hover:shadow-card hover:border-tv-blue/30 transition-all"
              >
                <span className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-tv-blue">
                  {rel.categoryLabel}
                </span>
                <h3 className="font-display text-[1.22rem] font-bold text-tv-heading mt-2 mb-2 group-hover:text-tv-blue transition-colors">
                  {rel.shortTitle}
                </h3>
                <p className="text-[0.9rem] text-tv-body mb-4 line-clamp-2">
                  {rel.desc}
                </p>
                <span className="inline-flex items-center gap-1.5 font-display text-[0.8rem] font-bold uppercase tracking-[0.1em] text-tv-heading group-hover:text-tv-blue">
                  View Service <ArrowRightIcon size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
