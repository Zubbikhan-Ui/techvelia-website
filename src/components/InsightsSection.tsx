import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ARTICLES } from "@/data/marketing";
import { ScrollReveal } from "./ScrollReveal";
import { ArrowRightIcon, ChevronRightIcon } from "./Icons";

export function InsightsSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const items = standalone ? ARTICLES : ARTICLES.slice(0, 3);

  return (
    <section
      id="insights"
      className={`${
        standalone
          ? "py-24 max-[960px]:py-16"
          : "pt-[196px] max-[960px]:pt-[148px] pb-28 max-[960px]:pb-[82px]"
      } bg-white`}
    >
      <div className="tv-container">
        {!standalone && (
          <ScrollReveal className="max-w-[720px] mx-auto text-center mb-[52px]">
            <div className="tv-eyebrow tv-eyebrow--center">
              Techvelia Insights
            </div>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.15] tracking-[-0.02em] text-tv-heading">
              Latest Playbooks on Digital Platforms &amp; Growth
            </h2>
          </ScrollReveal>
        )}

        <div
          className={`grid ${
            standalone
              ? "grid-cols-2 max-[960px]:grid-cols-1"
              : "grid-cols-3 max-[960px]:grid-cols-2 max-[640px]:grid-cols-1"
          } gap-7`}
        >
          {items.map((article) => (
            <ScrollReveal key={article.slug} className="flex">
              <article className="group w-full bg-white border border-tv-navy/8 rounded-[24px] overflow-hidden shadow-card flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_55px_rgba(1,13,36,0.1)]">
                <Link
                  href={`/insights/${article.slug}`}
                  className="relative h-[235px] overflow-hidden block"
                >
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    width={1100}
                    height={825}
                    sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                    className="w-full h-full object-cover transition-transform duration-550 group-hover:scale-106"
                  />
                  <span className="absolute top-[18px] right-[18px] bg-tv-blue text-white py-2 px-3.5 rounded-xl font-display text-[0.78rem] font-bold tracking-[0.08em] uppercase shadow-blue">
                    {article.categoryBadge}
                  </span>
                </Link>

                <div className="pt-[26px] px-[26px] pb-[22px] flex flex-col flex-1">
                  <div className="flex items-center gap-4 text-[0.82rem] text-tv-muted mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-tv-blue"
                      >
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                      {article.author}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-tv-blue"
                      >
                        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                      </svg>
                      {article.topic}
                    </span>
                  </div>

                  <h3 className="font-display text-[1.28rem] font-bold leading-[1.32] text-tv-heading mb-3">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="hover:text-tv-blue transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h3>

                  {standalone && (
                    <p className="text-[0.94rem] text-tv-body mb-5 flex-1">
                      {article.desc}
                    </p>
                  )}

                  <div
                    className={`pt-4 border-t border-tv-navy/8 flex items-center justify-between text-[0.84rem] ${
                      standalone ? "" : "mt-auto"
                    }`}
                  >
                    <Link
                      href={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-2 font-display font-bold tracking-[0.08em] uppercase text-tv-heading hover:text-tv-blue transition-colors"
                    >
                      Read Playbook
                      <ArrowRightIcon />
                    </Link>
                    <span className="text-tv-muted">{article.readTime}</span>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {!standalone && (
          <div className="mt-12 text-center">
            <Link href="/insights" className="tv-btn-pill">
              View All Growth Playbooks
              <span className="tv-btn-pill__icon">
                <ChevronRightIcon />
              </span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
