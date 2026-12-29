import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/data/home-projects";
import { ScrollReveal } from "./ScrollReveal";
import { ChevronRightIcon } from "./Icons";

const directoryIllustrations = new Set([
  "swift-key-and-lock",
  "the-packet-academy",
  "rik-joinery",
  "reyan-electronics",
]);

export function PortfolioSection({ showAll = false }: { showAll?: boolean }) {
  const projects = showAll ? PROJECTS : PROJECTS.slice(0, 6);
  return (
    <section
      id="case-studies"
      className="py-28 max-[960px]:py-[82px] bg-white"
    >
      <div className="tv-container">
        <ScrollReveal className="max-w-[740px] mx-auto text-center mb-[52px]">
          <div className="tv-eyebrow tv-eyebrow--center">{showAll ? "Project Portfolio" : "Selected Work"}</div>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.15] tracking-[-0.02em] text-tv-heading">
            Digital Platforms, Websites &amp;
            <br />
            Growth Systems Built to Scale
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-3 max-[960px]:grid-cols-2 max-[640px]:grid-cols-1 gap-7 items-start">
          {projects.map((item, idx) => {
            const isStaggered = idx === 1 || idx === 4;
            const isTall = item.variant === "tall";
            const isFeatured = item.variant === "featured";
            const illustrationFolder = showAll
              ? (directoryIllustrations.has(item.slug) ? "directory" : null)
              : "homepage";
            const cardImage = illustrationFolder
              ? `/assets/projects/${illustrationFolder}/${item.slug}.webp`
              : item.image;

            return (
              <ScrollReveal
                key={item.slug}
                className={isStaggered ? "min-[961px]:translate-y-6" : ""}
              >
                <Link
                  href={`/projects/${item.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${item.title} project details (opens in a new tab)`}
                  className={`group block relative rounded-[26px] overflow-hidden bg-tv-navy cursor-pointer shadow-card before:content-[''] before:absolute before:inset-0 before:bg-gradient-to-t before:from-tv-navy/75 before:via-tv-navy/10 before:to-transparent before:z-[1] ${
                    isTall ? "h-[430px]" : "h-[370px]"
                  }`}
                >
                  <Image
                    src={cardImage}
                    alt={illustrationFolder ? `${item.title} feature illustration` : item.imageAlt}
                    width={illustrationFolder ? 960 : item.screenshotWidth}
                    height={illustrationFolder ? 960 : item.screenshotHeight}
                    sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                    className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-107"
                  />

                  <span className="absolute top-4 left-4 z-[2] bg-tv-navy/85 backdrop-blur-sm text-white text-[0.72rem] font-bold uppercase tracking-[0.12em] px-3.5 py-1.5 rounded-full border border-white/15">
                    {item.badge}
                  </span>

                  <div
                    className={`absolute left-[18px] right-[18px] bottom-[18px] z-[2] rounded-[18px] py-5 px-[22px] flex items-center justify-between gap-3.5 transition-all duration-300 ${
                      isFeatured
                        ? "bg-tv-blue -translate-y-1"
                        : "bg-white/96 group-hover:bg-tv-blue group-hover:-translate-y-1"
                    }`}
                  >
                    <div>
                      <span
                        className={`block text-[0.75rem] font-bold uppercase tracking-[0.14em] mb-1 transition-colors ${
                          isFeatured
                            ? "text-white/85"
                            : "text-tv-blue group-hover:text-white/85"
                        }`}
                      >
                        {item.category}
                      </span>
                      <h3
                        className={`font-display text-[1.14rem] font-bold leading-[1.25] transition-colors ${
                          isFeatured
                            ? "text-white"
                            : "text-tv-heading group-hover:text-white"
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>

                    <span
                      className={`w-[42px] h-[42px] rounded-full inline-flex items-center justify-center shrink-0 transition-all ${
                        isFeatured
                          ? "bg-tv-navy text-white"
                          : "bg-tv-blue-soft text-tv-blue group-hover:bg-tv-navy group-hover:text-white"
                      }`}
                      aria-hidden="true"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                      >
                        <path d="M7 17 17 7M7 7h10v10" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>

        {!showAll && <div className="mt-14 text-center">
          <Link href="/projects" className="tv-btn-pill">
            View All Projects
            <span className="tv-btn-pill__icon">
              <ChevronRightIcon />
            </span>
          </Link>
        </div>}
      </div>
    </section>
  );
}
