"use client";

import React, { useState } from "react";
import Image from "next/image";
import { VISION_SLIDES } from "@/data/marketing";
import { ScrollReveal } from "./ScrollReveal";
import { ChevronLeftIcon, ChevronRightIcon } from "./Icons";

export function VisionSection() {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);

  const changeSlide = (nextIndex: number) => {
    const normalized =
      (nextIndex + VISION_SLIDES.length) % VISION_SLIDES.length;
    if (normalized === current) return;
    setFading(true);
    setTimeout(() => {
      setCurrent(normalized);
      setFading(false);
    }, 150);
  };

  const slide = VISION_SLIDES[current];

  return (
    <section
      id="vision"
      className="pt-[72px] pb-28 max-[960px]:pb-[82px]"
      style={{
        background:
          "radial-gradient(circle at 14% 55%, rgba(0, 75, 250, 0.06), transparent 44%), #ffffff",
      }}
    >
      <div className="tv-container grid grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] max-[960px]:grid-cols-1 items-center gap-16">
        <ScrollReveal>
          <div className="tv-eyebrow">Mission &amp; Vision</div>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.15] tracking-[-0.02em] text-tv-heading">
            What Drives Techvelia
            <br />
            Every Single Day
          </h2>
          <div className="h-px bg-tv-navy/8 my-[26px] mb-7" />

          <div
            className="w-12 h-12 rounded-[14px] bg-tv-blue-soft text-tv-blue inline-flex items-center justify-center mb-[18px]"
            aria-hidden="true"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11 7H5v6h3.5L6.5 17H9l2-4V7zm8 0h-6v6h3.5L14.5 17H17l2-4V7z" />
            </svg>
          </div>

          <p
            id="visionQuote"
            className={`text-[1.24rem] leading-[1.72] text-tv-heading font-medium min-h-[132px] transition-opacity duration-200 ${
              fading ? "opacity-0" : "opacity-100"
            }`}
          >
            {slide.quote}
          </p>

          <div className="mt-[22px]">
            <strong
              id="visionTitle"
              className="block font-display text-[1.15rem] text-tv-heading"
            >
              {slide.title}
            </strong>
            <span
              id="visionSub"
              className="text-[0.88rem] text-tv-blue font-semibold"
            >
              {slide.sub}
            </span>
          </div>

          <div className="mt-[30px] flex items-center gap-5">
            <div
              className="flex items-center gap-3"
              role="tablist"
              aria-label="Mission and Vision pillars"
            >
              {VISION_SLIDES.map((item, idx) => {
                const active = idx === current;
                return (
                  <button
                    key={item.title}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={item.title}
                    onClick={() => changeSlide(idx)}
                    className={`tv-hex-clip w-14 h-[60px] p-[3px] transition-all duration-250 ${
                      active
                        ? "bg-tv-blue opacity-100 -translate-y-0.5"
                        : "bg-transparent opacity-62 hover:bg-tv-blue hover:opacity-100 hover:-translate-y-0.5"
                    }`}
                  >
                    <span
                      className={`tv-hex-clip w-full h-full flex items-center justify-center font-display text-[0.9rem] font-bold ${
                        active
                          ? "bg-tv-blue-soft text-tv-blue"
                          : "bg-tv-navy text-white"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              className="flex-1 h-[2px]"
              style={{
                background:
                  "linear-gradient(to right, #004bfa, rgba(0, 75, 250, 0.1))",
              }}
              aria-hidden="true"
            />

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                id="visionPrev"
                onClick={() => changeSlide(current - 1)}
                aria-label="Previous statement"
                className="w-12 h-12 rounded-full border border-tv-navy/8 bg-white text-tv-heading inline-flex items-center justify-center hover:bg-tv-blue hover:border-tv-blue hover:text-white hover:shadow-blue transition-all"
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                id="visionNext"
                onClick={() => changeSlide(current + 1)}
                aria-label="Next statement"
                className="w-12 h-12 rounded-full border border-tv-navy/8 bg-white text-tv-heading inline-flex items-center justify-center hover:bg-tv-blue hover:border-tv-blue hover:text-white hover:shadow-blue transition-all"
              >
                <ChevronRightIcon size={18} />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Signature Arched Portrait with Offset Electric Blue Outline */}
        <ScrollReveal className="relative flex justify-center pt-4">
          <div
            className="absolute top-0 left-[calc(50%-190px)] w-[min(410px,100%)] h-[490px] rounded-t-[210px] rounded-b-[24px] border-[2.5px] border-tv-blue translate-x-4 translate-y-3.5 z-[1] pointer-events-none max-[640px]:hidden"
            aria-hidden="true"
          />
          <div className="relative w-[min(410px,100%)] h-[490px] max-[640px]:h-[390px] rounded-t-[210px] rounded-b-[24px] bg-tv-arch overflow-hidden z-[2]">
            <Image
              src="/assets/hero_founder_portrait.jpg"
              alt="Techvelia Founder & Leadership Portrait"
              width={825}
              height={1100}
              sizes="(max-width: 960px) 100vw, 410px"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="absolute -left-1.5 bottom-[42px] z-[3] bg-white rounded-2xl py-3.5 px-[18px] shadow-[0_18px_40px_rgba(1,13,36,0.14)] flex items-center gap-3 border border-tv-navy/8">
            <span className="w-[38px] h-[38px] rounded-[10px] bg-tv-blue text-white inline-flex items-center justify-center shrink-0">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </span>
            <div>
              <strong className="block font-display text-[0.95rem] text-tv-heading">
                Techvelia Leadership
              </strong>
              <span className="text-[0.78rem] text-tv-muted">
                Built for Business. Designed for Growth.
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
