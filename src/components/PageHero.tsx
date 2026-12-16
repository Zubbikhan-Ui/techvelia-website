import React from "react";
import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
}: PageHeroProps) {
  return (
    <section className="tv-hero-bg relative pt-[152px] pb-20 max-[960px]:pt-[134px] max-[960px]:pb-14 overflow-hidden">
      {/* Subtle Topographic Wave Motif */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
        viewBox="0 0 1440 520"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M-80 120C140 40 280 240 540 175C800 110 940 20 1200 95C1360 140 1460 105 1540 80"
          stroke="white"
          strokeWidth="1"
        />
        <path
          d="M-80 230C190 140 350 340 620 270C890 200 1020 110 1290 185C1410 220 1490 195 1540 175"
          stroke="white"
          strokeWidth="1"
        />
        <path
          d="M-80 350C230 260 430 440 710 370C990 300 1110 220 1360 285C1460 310 1510 295 1540 280"
          stroke="white"
          strokeWidth="1"
        />
      </svg>

      <div className="tv-container relative z-[2] text-center">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-center gap-2 text-[0.82rem] font-medium text-white/60 mb-6"
        >
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb.label}>
              {idx > 0 && <span className="text-white/35">/</span>}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="hover:text-tv-blue-light transition-colors"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-tv-blue-light font-semibold">
                  {crumb.label}
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="max-w-[860px] mx-auto text-center">
          <div className="tv-eyebrow tv-eyebrow--dark tv-eyebrow--center">
            {eyebrow}
          </div>
          <h1 className="font-display text-[clamp(2.35rem,4.8vw,4.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white mb-5">
            {title}
          </h1>
          <p className="text-[1.08rem] leading-[1.72] text-white/78 max-w-[700px] mx-auto">
            {description}
          </p>
          {children && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 [&>div]:justify-center">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
