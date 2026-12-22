import { pageSeo } from "@/lib/site-url";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ContactSection } from "@/components/ContactSection";
import { ScrollReveal } from "@/components/ScrollReveal";
import { JsonLd } from "@/components/JsonLd";
import { CONTACT_FAQS } from "@/data/marketing";

export const metadata: Metadata = {
  ...pageSeo("/contact"),
  title: "Contact Techvelia Marketing — Free Web & Growth Audit",
  description:
    "Start your custom website, WordPress/Elementor build, LMS portal, or Technical SEO project with Techvelia Marketing. Request a free website speed & conversion audit.",
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: CONTACT_FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={FAQ_SCHEMA} />

      <PageHero
        eyebrow="Free Web & Growth Audit"
        title={
          <>
            Let&apos;s Engineer a Website
            <br />
            That Ranks &amp; Converts
          </>
        }
        description="Tell us about your website project, redesign, WordPress/Elementor build, LMS portal, or SEO goals. Our web engineers will map a clear, fast launch plan."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />

      <ContactSection standalone />

      {/* Direct Service Paths + FAQs */}
      <section className="pt-20 pb-32 max-[960px]:pb-24 bg-white">
        <div className="tv-container">
          <div className="grid grid-cols-3 max-[960px]:grid-cols-1 gap-6 mb-20">
            <ScrollReveal className="bg-tv-surface border border-tv-navy/8 rounded-[24px] p-7">
              <span className="inline-block text-[0.74rem] font-bold uppercase tracking-[0.14em] text-tv-blue bg-tv-blue-soft px-3 py-1 rounded-full mb-3">
                Web Development
              </span>
              <h2 className="font-display text-[1.35rem] font-bold text-tv-heading mb-2">
                Custom Sites, WordPress &amp; LMS
              </h2>
              <p className="text-[0.92rem] text-tv-body mb-4">
                Next.js websites, lean Elementor Pro builds, WooCommerce
                storefronts, and custom LMS portals.
              </p>
              <Link
                href="/services/website-design-development"
                className="font-display text-[0.84rem] font-bold uppercase tracking-[0.08em] text-tv-blue hover:underline underline-offset-4"
              >
                Explore Web Development &rarr;
              </Link>
            </ScrollReveal>

            <ScrollReveal className="bg-tv-surface border border-tv-navy/8 rounded-[24px] p-7">
              <span className="inline-block text-[0.74rem] font-bold uppercase tracking-[0.14em] text-tv-blue bg-tv-blue-soft px-3 py-1 rounded-full mb-3">
                SEO &amp; Conversion
              </span>
              <h2 className="font-display text-[1.35rem] font-bold text-tv-heading mb-2">
                Technical SEO &amp; Landing CRO
              </h2>
              <p className="text-[0.92rem] text-tv-body mb-4">
                Core Web Vitals tuning, JSON-LD schema, Local SEO, and landing
                pages paired with paid traffic.
              </p>
              <Link
                href="/services/seo-services"
                className="font-display text-[0.84rem] font-bold uppercase tracking-[0.08em] text-tv-blue hover:underline underline-offset-4"
              >
                Explore Technical SEO &rarr;
              </Link>
            </ScrollReveal>

            <ScrollReveal className="bg-tv-surface border border-tv-navy/8 rounded-[24px] p-7">
              <span className="inline-block text-[0.74rem] font-bold uppercase tracking-[0.14em] text-tv-navy bg-tv-surface-2 px-3 py-1 rounded-full mb-3">
                UI Design &amp; Care
              </span>
              <h2 className="font-display text-[1.35rem] font-bold text-tv-heading mb-2">
                Web UI Systems &amp; Maintenance
              </h2>
              <p className="text-[0.92rem] text-tv-body mb-4">
                Figma web UI kits, brand identity, conversion copywriting, and
                monthly site maintenance.
              </p>
              <Link
                href="/services/branding-creative-design"
                className="font-display text-[0.84rem] font-bold uppercase tracking-[0.08em] text-tv-blue hover:underline underline-offset-4"
              >
                Explore UI &amp; Care &rarr;
              </Link>
            </ScrollReveal>
          </div>

          <ScrollReveal className="max-w-[720px] mx-auto text-center mb-12">
            <div className="tv-eyebrow tv-eyebrow--center">Common Questions</div>
            <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.7rem)] font-bold text-tv-heading">
              Frequently Asked Questions
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-2 max-[960px]:grid-cols-1 gap-6">
            {CONTACT_FAQS.map((faq) => (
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
    </>
  );
}
