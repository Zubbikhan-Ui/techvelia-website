"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { CORE_VALUES, INDUSTRY_SECTORS } from "@/data/marketing";
import { ScrollReveal } from "./ScrollReveal";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  IndustryIcon,
  ValueIcon,
} from "./Icons";

export function ValuesIndustriesSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.getBoundingClientRect().width + 24 : 320;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section
      id="industries"
      className="pt-28 max-[960px]:pt-[82px] pb-[72px] bg-white relative overflow-hidden"
    >
      <div className="tv-container">
        <ScrollReveal className="flex flex-wrap items-end justify-between gap-5 mb-11">
          <div className="max-w-[720px]">
            <div className="tv-eyebrow">Techvelia Principles</div>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.15] tracking-[-0.02em] text-tv-heading">
              Eight Principles Behind Every
              <br />
              Platform &amp; Brand We Deliver
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              id="valuesPrev"
              onClick={() => scrollTrack(-1)}
              aria-label="Previous values"
              className="w-12 h-12 rounded-full border border-tv-navy/8 bg-white text-tv-heading inline-flex items-center justify-center hover:bg-tv-blue hover:border-tv-blue hover:text-white hover:shadow-blue transition-all"
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              id="valuesNext"
              onClick={() => scrollTrack(1)}
              aria-label="Next values"
              className="w-12 h-12 rounded-full border border-tv-navy/8 bg-white text-tv-heading inline-flex items-center justify-center hover:bg-tv-blue hover:border-tv-blue hover:text-white hover:shadow-blue transition-all"
            >
              <ChevronRightIcon size={18} />
            </button>
          </div>
        </ScrollReveal>

        <div ref={trackRef} id="valuesTrack" className="tv-values-track">
          {CORE_VALUES.map((val) => (
            <article
              key={val.num}
              className="group snap-start bg-tv-surface border border-tv-navy/8 rounded-[24px] py-8 px-[26px] relative transition-all duration-300 hover:bg-white hover:-translate-y-1.5 hover:shadow-card hover:border-tv-blue/25"
            >
              <span className="absolute top-6 right-6 font-display text-[0.84rem] font-bold text-tv-muted">
                {val.num}
              </span>
              <div className="w-14 h-14 rounded-2xl bg-white text-tv-blue inline-flex items-center justify-center mb-[22px] shadow-[0_8px_22px_rgba(1,13,36,0.06)] transition-all duration-300 group-hover:bg-tv-blue group-hover:text-white">
                <ValueIcon name={val.iconName} />
              </div>
              <h3 className="font-display text-[1.25rem] font-bold text-tv-heading mb-2.5">
                {val.title}
              </h3>
              <p className="text-[0.93rem] text-tv-body leading-[1.65]">
                {val.desc}
              </p>
            </article>
          ))}
        </div>

        {/* Industries Hairline Trust Strip */}
        <ScrollReveal className="mt-[72px]">
          <div className="flex items-center gap-6 mb-[34px] before:content-[''] before:flex-1 before:h-px before:bg-tv-navy/8 after:content-[''] after:flex-1 after:h-px after:bg-tv-navy/8">
            <span className="font-display text-[0.86rem] font-bold tracking-[0.2em] uppercase text-tv-heading whitespace-nowrap max-[640px]:whitespace-normal max-[640px]:text-center">
              Industries Built &amp; Scaled by Techvelia
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {INDUSTRY_SECTORS.map((industry) => (
              <Link
                key={industry.label}
                href="/industries"
                className="inline-flex items-center gap-2.5 py-3 px-5 rounded-full bg-white border border-tv-navy/8 font-display text-[0.92rem] font-semibold text-tv-heading transition-all duration-250 hover:border-tv-blue hover:bg-tv-blue-soft hover:text-tv-blue hover:-translate-y-0.5"
              >
                <IndustryIcon name={industry.iconName} />
                {industry.label}
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
