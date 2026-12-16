import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { ChevronRightIcon } from "./Icons";

const WHY_POINTS = [
  "Custom Next.js, React & WordPress builds",
  "Optimized for Core Web Vitals (LCP, INP, CLS)",
  "Conversion-first UI/UX & digital systems",
  "Unified SEO, LMS portals & growth strategy",
];

export function WhyChooseSection() {
  return (
    <section
      id="why-us"
      className="tv-why-bg py-28 max-[960px]:py-[82px] relative overflow-hidden"
    >
      <div className="tv-container grid grid-cols-2 max-[960px]:grid-cols-1 items-center gap-14">
        <ScrollReveal>
          <div className="tv-eyebrow tv-eyebrow--dark">Why Techvelia</div>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
            BUILT FOR SPEED.
            <br />
            DESIGNED FOR GROWTH.
          </h2>
          <p className="mt-4 text-[1.05rem] text-white/76">
            Generic templates and fragmented tools slow down growth. Techvelia
            engineers clean digital platforms, brand-aligned websites, and
            structured growth systems designed around real business outcomes.
          </p>

          <div className="mt-[30px] py-6 px-[26px] rounded-[22px] bg-white/5 border border-white/14 flex max-[640px]:flex-col items-center max-[640px]:items-start gap-5">
            <span
              className="w-[60px] h-[60px] rounded-full bg-tv-blue text-white inline-flex items-center justify-center shrink-0 shadow-blue"
              aria-hidden="true"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </span>
            <div className="font-display text-[1.15rem] font-bold text-white pr-[18px] max-[640px]:pr-0 border-r max-[640px]:border-r-0 border-white/14 min-w-[170px]">
              Build Smarter.
              <br />
              Grow Further.
            </div>
            <p className="text-[0.92rem] text-white/76">
              Targeting 95+ Lighthouse Performance and clean mobile UX so your
              website, portal, and campaigns earn trust from the very first click.
            </p>
          </div>

          <ul className="grid grid-cols-2 max-[640px]:grid-cols-1 gap-x-[18px] gap-y-3 mt-[26px] mb-[34px]">
            {WHY_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2.5 text-[0.92rem] text-white/88"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="text-tv-blue-sky shrink-0"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <Link href="/contact" className="tv-btn-pill">
            Start a Project
            <span className="tv-btn-pill__icon">
              <ChevronRightIcon />
            </span>
          </Link>
        </ScrollReveal>

        {/* 2x2 Circular Cluster with Center Brand Emblem */}
        <ScrollReveal className="relative grid grid-cols-[repeat(2,minmax(0,265px))] justify-center gap-5">
          <div className="w-full aspect-square rounded-full overflow-hidden relative border-4 border-white/14 group">
            <Image
              src="/assets/why_growth_metrics.jpg"
              alt="Targeting 95+ Lighthouse Performance and Core Web Vitals optimization"
              width={800}
              height={800}
              sizes="265px"
              className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-107"
            />
          </div>

          <Link
            href="/services/website-design-development"
            className="w-full aspect-square rounded-full overflow-hidden relative text-white flex flex-col items-center justify-center text-center p-7 shadow-[0_24px_50px_rgba(0,75,250,0.34)] transition-transform hover:scale-103"
            style={{
              background:
                "linear-gradient(145deg, #1f6bff 0%, #004bfa 55%, #0038bd 100%)",
            }}
          >
            <span className="text-[0.74rem] font-bold tracking-[0.18em] uppercase opacity-85 mb-2">
              Digital Platforms
            </span>
            <h3 className="font-display text-[1.35rem] font-bold leading-[1.2]">
              Next.js, WordPress
              <br />
              &amp; LMS Portals.
            </h3>
          </Link>

          <Link
            href="/services/seo-services"
            className="w-full aspect-square rounded-full overflow-hidden relative text-white flex flex-col items-center justify-center text-center p-7 shadow-[0_24px_50px_rgba(0,75,250,0.34)] transition-transform hover:scale-103"
            style={{
              background:
                "linear-gradient(145deg, #1f6bff 0%, #004bfa 55%, #0038bd 100%)",
            }}
          >
            <span className="text-[0.74rem] font-bold tracking-[0.18em] uppercase opacity-85 mb-2">
              Rank &amp; Convert
            </span>
            <h3 className="font-display text-[1.35rem] font-bold leading-[1.2]">
              Built for Speed
              <br />
              &amp; Responsiveness.
            </h3>
          </Link>

          <div className="w-full aspect-square rounded-full overflow-hidden relative border-4 border-white/14 group">
            <Image
              src="/assets/why_channel_stack.jpg"
              alt="Next.js, WordPress Elementor, LMS and Technical SEO Stack"
              width={800}
              height={800}
              sizes="265px"
              className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-107"
            />
          </div>

          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[78px] h-[78px] rounded-full bg-white border-[6px] border-tv-navy flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.4)] z-[3]"
            aria-hidden="true"
          >
            <Image
              src="/assets/logo-icon.png"
              alt=""
              width={214}
              height={215}
              className="w-9 h-9 object-contain"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
