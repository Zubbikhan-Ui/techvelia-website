"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FEATURED_HOME_SERVICES,
  type ServiceCategory,
} from "@/data/marketing";
import { useSite } from "./SiteContext";
import { ScrollReveal } from "./ScrollReveal";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ServiceIcon,
} from "./Icons";

const TABS: { key: ServiceCategory; label: string }[] = [
  { key: "all", label: "All Services" },
  { key: "web", label: "Web Development" },
  { key: "growth", label: "SEO & Growth" },
  { key: "brand", label: "UI & Content" },
];

export function SolutionsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { serviceCategory, setServiceCategory, openServiceModal } = useSite();

  const visibleCards = FEATURED_HOME_SERVICES.filter(
    (card) => serviceCategory === "all" || card.category === serviceCategory
  );

  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  }, [serviceCategory]);

  const scrollTrack = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.getBoundingClientRect().width + 26 : 360;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section
      id="services"
      className="py-28 max-[960px]:py-[82px]"
      style={{
        background:
          "radial-gradient(circle at 8% 12%, rgba(0, 75, 250, 0.045), transparent 36%), radial-gradient(circle at 92% 88%, rgba(0, 75, 250, 0.05), transparent 40%), #ffffff",
      }}
    >
      <div className="tv-container-wide">
        <ScrollReveal className="flex flex-wrap items-end justify-between gap-6 mb-[42px]">
          <div className="max-w-[720px]">
            <div className="tv-eyebrow">Featured Solutions</div>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.15] tracking-[-0.02em] text-tv-heading">
              Digital Platforms &amp; Growth
              <br />
              Built for Modern Businesses
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div
              className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-tv-surface border border-tv-navy/8"
              role="tablist"
              aria-label="Filter web and marketing services by category"
            >
              {TABS.map((tab) => {
                const active = serviceCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setServiceCategory(tab.key)}
                    className={`px-5 py-[10px] rounded-full font-display text-[0.86rem] font-semibold transition-all duration-250 ${
                      active
                        ? "bg-tv-blue text-white shadow-[0_8px_20px_rgba(0,75,250,0.25)]"
                        : "text-tv-body hover:text-tv-heading"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                id="servicesPrev"
                onClick={() => scrollTrack(-1)}
                aria-label="Previous services"
                className="w-12 h-12 rounded-full border border-tv-navy/8 bg-white text-tv-heading inline-flex items-center justify-center hover:bg-tv-blue hover:border-tv-blue hover:text-white hover:shadow-blue transition-all"
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                id="servicesNext"
                onClick={() => scrollTrack(1)}
                aria-label="Next services"
                className="w-12 h-12 rounded-full border border-tv-navy/8 bg-white text-tv-heading inline-flex items-center justify-center hover:bg-tv-blue hover:border-tv-blue hover:text-white hover:shadow-blue transition-all"
              >
                <ChevronRightIcon size={18} />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div ref={trackRef} id="servicesTrack" className="tv-services-track">
          {visibleCards.map((card) => (
            <article
              key={card.slug}
              className="group relative snap-start flex flex-col transition-transform duration-350 hover:-translate-y-1.5"
            >
              <div className="tv-notched-card flex-1 bg-white border border-tv-navy/8 rounded-[26px] pt-7 px-7 pb-6 shadow-card flex flex-col">
                <span
                  className={`inline-flex items-center self-start text-[0.72rem] font-bold uppercase tracking-[0.1em] px-3 py-1 rounded-full mb-3 ${
                    card.category === "brand"
                      ? "bg-tv-surface-2 text-tv-navy"
                      : "bg-tv-blue-soft text-tv-blue"
                  }`}
                >
                  {card.categoryLabel}
                </span>

                <h3 className="font-display text-[1.38rem] font-bold leading-[1.25] min-h-[2.5em] text-tv-heading mb-[18px]">
                  <Link
                    href={`/services/${card.slug}`}
                    className="hover:text-tv-blue transition-colors"
                  >
                    {card.shortTitle}
                  </Link>
                </h3>

                <Link
                  href={`/services/${card.slug}`}
                  className="relative mb-[26px] block"
                >
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    width={1100}
                    height={825}
                    sizes="(max-width: 640px) 88vw, (max-width: 1120px) 48vw, 32vw"
                    className="w-full h-[215px] object-cover rounded-[18px]"
                  />
                  <span
                    className="absolute left-[18px] -bottom-[22px] w-[58px] h-[58px] rounded-full bg-tv-blue text-white border-4 border-white inline-flex items-center justify-center shadow-blue"
                    aria-hidden="true"
                  >
                    <ServiceIcon name={card.iconName} />
                  </span>
                </Link>

                <ul className="grid gap-2 mt-2 mb-[22px] flex-1">
                  {card.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-[0.92rem] text-tv-body"
                    >
                      <span
                        className="w-[7px] h-[7px] rounded-full bg-tv-blue mt-[9px] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-tv-navy/8 pr-[76px]">
                  <Link
                    href={`/services/${card.slug}`}
                    className="inline-flex items-center gap-2 font-display text-[0.82rem] font-bold tracking-[0.12em] uppercase text-tv-heading hover:text-tv-blue transition-colors"
                  >
                    Explore Service
                    <ArrowRightIcon />
                  </Link>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openServiceModal(card.slug)}
                aria-label={`Quick view ${card.shortTitle}`}
                title="Quick feature preview"
                className="absolute right-[2px] bottom-[2px] w-[60px] h-[60px] rounded-[18px] bg-tv-blue text-white inline-flex items-center justify-center shadow-blue transition-all duration-250 group-hover:bg-tv-navy group-hover:scale-106"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/services" className="tv-btn-pill">
            Explore All 9 Services
            <span className="tv-btn-pill__icon">
              <ChevronRightIcon />
            </span>
          </Link>
          <Link href="/case-studies" className="tv-btn-pill tv-btn-pill--dark">
            See Web &amp; Growth Work
            <span className="tv-btn-pill__icon">
              <ChevronRightIcon />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
