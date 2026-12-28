"use client";

import Link from "next/link";
import { FEATURED_HOME_SERVICES } from "@/data/marketing";
import { useSite } from "./SiteContext";
import { ArrowRightIcon, ChevronRightIcon, ServiceIcon } from "./Icons";

const categories = [
  { key: "web", title: "Websites & Platforms" },
  { key: "growth", title: "SEO & Growth" },
  { key: "brand", title: "Brand & Content" },
] as const;

export function SolutionsSection() {
  const { openServiceModal } = useSite();

  return (
    <section id="services" aria-labelledby="home-services-title" className="bg-tv-surface py-20 max-[640px]:py-14">
      <div className="tv-container-wide">
        <h2 id="home-services-title" className="mb-9 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold tracking-[-0.02em] text-tv-heading">
          Services
        </h2>

        <div className="grid gap-8">
          {categories.map(({ key, title }) => (
            <section key={key} aria-labelledby={`home-services-${key}`}>
              <h3 id={`home-services-${key}`} className="mb-3 font-display text-lg font-bold text-tv-heading">{title}</h3>
              <div className="grid grid-cols-1 gap-3 min-[640px]:grid-cols-2 min-[960px]:grid-cols-3">
                {FEATURED_HOME_SERVICES.filter((service) => service.category === key).map((service) => (
                  <article key={service.slug}
                    className="group flex min-w-0 flex-col gap-3 rounded-2xl border border-tv-navy/10 bg-white p-5 shadow-card transition-colors hover:border-tv-blue/35">
                    <div className="flex items-start gap-3">
                      <span aria-hidden="true" className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-tv-blue-soft text-tv-blue">
                        <ServiceIcon name={service.iconName} />
                      </span>
                      <h4 className="pt-1 font-display text-lg font-bold leading-snug text-tv-heading">
                        <Link href={`/services/${service.slug}`} className="hover:text-tv-blue">{service.shortTitle}</Link>
                      </h4>
                    </div>
                    <ul className="grid flex-1 content-start gap-1 pl-4 text-sm leading-relaxed text-tv-body">
                      {service.bullets.slice(0, 2).map((bullet) => <li key={bullet} className="list-disc marker:text-tv-blue">{bullet}</li>)}
                    </ul>
                    <div className="flex flex-wrap items-center justify-between gap-x-3 border-t border-tv-navy/8 pt-2">
                      <Link href={`/services/${service.slug}`} aria-label={`Explore ${service.shortTitle}`}
                        className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-tv-blue">
                        Explore service <ArrowRightIcon />
                      </Link>
                      <button type="button" onClick={() => openServiceModal(service.slug)} aria-label={`Quick view ${service.shortTitle}`}
                        className="min-h-11 rounded-lg px-2 text-sm font-semibold text-tv-body hover:bg-tv-blue-soft hover:text-tv-blue">
                        Quick view
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-8">
          <Link href="/services" className="tv-btn-pill">
            Compare all services
            <span className="tv-btn-pill__icon"><ChevronRightIcon /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
