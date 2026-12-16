import React from "react";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { StatsCounters } from "./StatsCounters";
import { ChevronRightIcon } from "./Icons";

function ConnectorArrow() {
  return (
    <svg
      className="absolute top-[38px] -right-[54px] w-[96px] pointer-events-none opacity-85 max-[960px]:hidden"
      viewBox="0 0 110 48"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 34C28 12 46 6 58 22C66 32 48 38 46 26C44 12 72 6 100 22"
        stroke="#3B82F6"
        strokeWidth="2"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <path
        d="M92 14L102 23L90 28"
        stroke="#3B82F6"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProcessSection() {
  return (
    <section id="process" className="px-6">
      <ScrollReveal className="tv-process-bg max-w-[1480px] mx-auto rounded-[34px] max-[640px]:rounded-[24px] py-[82px] px-14 max-[640px]:py-12 max-[640px]:px-[22px] relative overflow-hidden">
        <StatsCounters />

        <div className="max-w-[760px] mx-auto text-center mb-[52px]">
          <div className="tv-eyebrow tv-eyebrow--dark tv-eyebrow--center">
            Our Process
          </div>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
            DISCOVER, DESIGN, DEVELOP
            <br />
            AND GROW WITH CLARITY
          </h2>
        </div>

        <div className="grid grid-cols-4 max-[1120px]:grid-cols-2 max-[640px]:grid-cols-1 gap-8 relative mt-14">
          <div className="group text-center relative px-3">
            <div className="relative w-[108px] h-[108px] mx-auto mb-[24px] rounded-full bg-tv-blue text-white flex items-center justify-center shadow-[0_20px_44px_rgba(0,75,250,0.34)] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-104">
              <span className="absolute -top-1 -right-1 w-[36px] h-[36px] rounded-full bg-tv-navy text-white border-2 border-white/22 font-display text-[0.82rem] font-bold flex items-center justify-center">
                01
              </span>
              <svg
                width="38"
                height="38"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </div>
            <h3 className="font-display text-[1.35rem] font-bold text-white mb-2.5">
              Discover
            </h3>
            <p className="text-[0.92rem] text-white/76">
              Audit your current site speed, search structure, audience journey,
              and business goals to map a clear digital blueprint.
            </p>
            <div className="max-[1120px]:hidden">
              <ConnectorArrow />
            </div>
          </div>

          <div className="group text-center relative px-3">
            <div className="relative w-[108px] h-[108px] mx-auto mb-[24px] rounded-full bg-tv-blue text-white flex items-center justify-center shadow-[0_20px_44px_rgba(0,75,250,0.34)] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-104">
              <span className="absolute -top-1 -right-1 w-[36px] h-[36px] rounded-full bg-tv-navy text-white border-2 border-white/22 font-display text-[0.82rem] font-bold flex items-center justify-center">
                02
              </span>
              <svg
                width="38"
                height="38"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <rect width="18" height="18" x="3" y="3" rx="3" />
                <path d="M3 9h18M9 21V9" />
              </svg>
            </div>
            <h3 className="font-display text-[1.35rem] font-bold text-white mb-2.5">
              Design
            </h3>
            <p className="text-[0.92rem] text-white/76">
              Craft brand-aligned UI/UX systems, wireframe flows, and
              persuasive page messaging tailored to how buyers decide.
            </p>
            <div className="max-[1120px]:hidden">
              <ConnectorArrow />
            </div>
          </div>

          <div className="group text-center relative px-3">
            <div className="relative w-[108px] h-[108px] mx-auto mb-[24px] rounded-full bg-tv-blue text-white flex items-center justify-center shadow-[0_20px_44px_rgba(0,75,250,0.34)] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-104">
              <span className="absolute -top-1 -right-1 w-[36px] h-[36px] rounded-full bg-tv-navy text-white border-2 border-white/22 font-display text-[0.82rem] font-bold flex items-center justify-center">
                03
              </span>
              <svg
                width="38"
                height="38"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </div>
            <h3 className="font-display text-[1.35rem] font-bold text-white mb-2.5">
              Develop
            </h3>
            <p className="text-[0.92rem] text-white/76">
              Build scalable Next.js sites, WordPress &amp; Elementor platforms,
              and LMS portals optimized for speed and Core Web Vitals.
            </p>
            <div className="max-[1120px]:hidden">
              <ConnectorArrow />
            </div>
          </div>

          <div className="group text-center relative px-3">
            <div className="relative w-[108px] h-[108px] mx-auto mb-[24px] rounded-full bg-tv-navy-3 border-2 border-tv-blue text-tv-blue-light flex items-center justify-center shadow-[0_20px_44px_rgba(0,75,250,0.34)] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-104">
              <span className="absolute -top-1 -right-1 w-[36px] h-[36px] rounded-full bg-tv-blue text-white border-2 border-tv-navy font-display text-[0.82rem] font-bold flex items-center justify-center">
                04
              </span>
              <svg
                width="38"
                height="38"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
              </svg>
            </div>
            <h3 className="font-display text-[1.35rem] font-bold text-white mb-2.5">
              Grow
            </h3>
            <p className="text-[0.92rem] text-white/76">
              Validate Lighthouse QA, structured schema, and analytics tracking
              — then compound demand with SEO and performance campaigns.
            </p>
          </div>
        </div>

        <div className="mt-[62px] pt-[34px] border-t border-white/14 flex flex-wrap items-center justify-center gap-5 text-white/76 text-[1rem]">
          <span>
            Ready to launch a faster, clearer digital presence?{" "}
            <strong className="text-white">
              Start a conversation with Techvelia today.
            </strong>
          </span>
          <Link href="/contact" className="tv-btn-pill">
            Start a Project
            <span className="tv-btn-pill__icon">
              <ChevronRightIcon size={15} />
            </span>
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
