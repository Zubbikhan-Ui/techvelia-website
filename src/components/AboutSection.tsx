import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { ChevronRightIcon } from "./Icons";

export function AboutSection({ isStandalone = false }: { isStandalone?: boolean }) {
  return (
    <section
      id="about"
      className={`${isStandalone ? "py-24 max-[960px]:py-16" : "pt-24 max-[960px]:pt-[76px] pb-24 max-[960px]:pb-[76px]"} bg-white`}
    >
      <div className="tv-container grid grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] max-[960px]:grid-cols-1 items-center gap-16">
        <ScrollReveal className="relative grid grid-cols-[1.05fr_0.95fr] max-[640px]:grid-cols-1 gap-[18px] items-stretch">
          <div className="rounded-[26px] overflow-hidden h-[500px] max-[640px]:h-[300px] shadow-card">
            <Image
              src="/assets/techvelia_agency_team.jpg"
              alt="Techvelia product strategists, web engineers and creative designers collaborating"
              width={1100}
              height={825}
              sizes="(max-width: 640px) 100vw, 340px"
              className="w-full h-full object-cover transition-transform duration-600 hover:scale-104"
            />
          </div>

          <div className="grid gap-[18px]">
            <div className="rounded-[24px] overflow-hidden h-[241px] shadow-card">
              <Image
                src="/assets/about_creative_desk.jpg"
                alt="UI design systems, brand tokens and component architecture"
                width={1100}
                height={825}
                sizes="(max-width: 640px) 100vw, 300px"
                className="w-full h-full object-cover transition-transform duration-600 hover:scale-104"
              />
            </div>
            <div className="rounded-[24px] overflow-hidden h-[241px] shadow-card">
              <Image
                src="/assets/about_growth_session.jpg"
                alt="Techvelia team reviewing Lighthouse performance and conversion analytics"
                width={1100}
                height={825}
                sizes="(max-width: 640px) 100vw, 300px"
                className="w-full h-full object-cover transition-transform duration-600 hover:scale-104"
              />
            </div>
          </div>

          {/* Signature Rotating Circular Stamp Seal */}
          <div
            className="absolute top-1/2 left-[52%] max-[640px]:top-[290px] max-[640px]:left-1/2 -translate-x-1/2 -translate-y-1/2 w-[146px] h-[146px] max-[640px]:w-[118px] max-[640px]:h-[118px] rounded-full bg-tv-blue border-[7px] border-white shadow-[0_18px_40px_rgba(0,75,250,0.34)] flex items-center justify-center z-[3]"
            aria-hidden="true"
          >
            <svg
              className="tv-spin-slow w-[124px] h-[124px]"
              viewBox="0 0 140 140"
            >
              <defs>
                <path
                  id="sealCircle"
                  d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                />
              </defs>
              <text
                fill="#FFFFFF"
                fontFamily="var(--font-display)"
                fontSize="11.2"
                fontWeight="700"
                letterSpacing="2.4"
              >
                <textPath href="#sealCircle">
                  TECHVELIA · BUILT FOR GROWTH ·{" "}
                </textPath>
              </text>
            </svg>
            <div className="absolute w-[52px] h-[52px] rounded-full bg-white flex items-center justify-center">
              <Image
                src="/assets/logo-icon.png"
                alt=""
                width={214}
                height={215}
                className="w-7 h-7 object-contain"
              />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="tv-eyebrow">About Techvelia</div>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.15] tracking-[-0.02em] text-tv-heading">
            Built for What&apos;s Next. Engineered for Measurable Growth.
          </h2>
          <p className="mt-5 text-[1.02rem] text-tv-body">
            Techvelia unites technology-first digital engineering with strategic
            marketing execution. From custom Next.js websites, WordPress &amp;
            Elementor builds, and LMS portals to Technical SEO and paid
            acquisition, every deliverable works together as one cohesive growth
            system.
          </p>

          <div className="grid grid-cols-2 max-[640px]:grid-cols-1 gap-3.5 mt-6">
            <Link
              href="/services/website-design-development"
              className="block px-[18px] py-4 rounded-[18px] bg-tv-surface border border-tv-navy/8 hover:border-tv-blue/35 transition-colors"
            >
              <strong className="block font-display text-[1rem] text-tv-heading mb-1">
                Web &amp; Portal Engineering &rarr;
              </strong>
              <span className="text-[0.85rem] text-tv-body">
                Next.js platforms, WordPress &amp; Elementor, e-commerce &amp;
                LMS built for speed and responsiveness.
              </span>
            </Link>
            <Link
              href="/services/seo-services"
              className="block px-[18px] py-4 rounded-[18px] bg-tv-surface border border-tv-navy/8 hover:border-tv-blue/35 transition-colors"
            >
              <strong className="block font-display text-[1rem] text-tv-heading mb-1">
                Search, Brand &amp; CRO &rarr;
              </strong>
              <span className="text-[0.85rem] text-tv-body">
                Technical SEO, JSON-LD schema, performance marketing &amp;
                conversion-focused brand identity.
              </span>
            </Link>
          </div>

          {/* Signature 87px Pill Highlight Bar */}
          <div className="mt-[26px] flex items-center gap-4 py-3 pr-6 pl-3.5 rounded-[87px] border border-tv-navy/8 bg-white shadow-[0_10px_28px_rgba(1,13,36,0.05)]">
            <span
              className="w-[54px] h-[54px] rounded-full bg-tv-surface text-tv-blue inline-flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </span>
            <p className="font-display text-[1.02rem] font-semibold text-tv-heading leading-[1.35]">
              Build Smarter. Operate Better. Grow Further — digital solutions
              optimized for Core Web Vitals and conversion.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-7">
            <Link
              href={isStandalone ? "/contact" : "/about"}
              className="tv-btn-pill"
            >
              {isStandalone ? "Start a Project" : "Discover Techvelia"}
              <span className="tv-btn-pill__icon">
                <ChevronRightIcon />
              </span>
            </Link>

            <a
              href="mailto:hello@techvelia.com"
              className="inline-flex items-center gap-3 group"
            >
              <span className="w-12 h-12 rounded-full bg-tv-blue-soft text-tv-blue inline-flex items-center justify-center shrink-0">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <div>
                <span className="block text-[0.78rem] text-tv-muted">
                  Techvelia Strategy Desk
                </span>
                <strong className="font-display text-[1rem] text-tv-heading group-hover:text-tv-blue transition-colors">
                  hello@techvelia.com
                </strong>
              </div>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
