"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSite } from "./SiteContext";
import { ChevronRightIcon } from "./Icons";
import type { ServiceSlug } from "@/data/marketing";

const WEB_SERVICES: { slug: ServiceSlug; label: string }[] = [
  { slug: "website-design-development", label: "Website Design & Dev" },
  { slug: "wordpress-elementor", label: "WordPress & Elementor" },
  { slug: "lms-elearning", label: "LMS & E-Learning" },
];

const GROWTH_SERVICES: { slug: ServiceSlug; label: string }[] = [
  { slug: "paid-advertising", label: "Paid Ads (Meta, Google, TikTok)" },
  { slug: "seo-services", label: "SEO & Local Search" },
  { slug: "digital-marketing-strategy", label: "Digital Growth Strategy" },
];

const BRAND_SERVICES: { slug: ServiceSlug; label: string }[] = [
  { slug: "social-media-marketing", label: "Social Media Marketing" },
  { slug: "branding-creative-design", label: "Branding & Creative Design" },
  { slug: "content-digital-solutions", label: "Copywriting & Content" },
];

const MOBILE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/insights", label: "Blogs" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesWrapRef = React.useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { drawerOpen, setDrawerOpen } = useSite();

  useEffect(() => {
    const updateHeader = () => setIsSticky(window.scrollY > 44);
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setDrawerOpen(false);
  }, [pathname, setDrawerOpen]);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (
        servicesWrapRef.current &&
        !servicesWrapRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeServicesMenu = () => {
    setServicesOpen(false);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  const isActivePath = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const getNavLinkClass = (active: boolean) =>
    `inline-flex items-center gap-[5px] px-3.5 py-2.5 font-display text-[0.84rem] font-semibold tracking-[0.06em] uppercase rounded-full transition-colors ${
      active
        ? isSticky
          ? "text-tv-blue"
          : "text-tv-blue-light"
        : isSticky
        ? "text-tv-heading hover:text-tv-blue"
        : "text-white/90 hover:text-tv-blue-light"
    }`;

  const dropdownItemClass =
    "flex items-center justify-between w-full text-left px-3 py-2 rounded-lg text-[0.88rem] font-medium text-tv-heading hover:bg-tv-blue-soft hover:text-tv-blue transition-colors";

  return (
    <>
      <header
        id="siteHeader"
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-350 ${
          isSticky
            ? "p-0 bg-white/96 backdrop-blur-[14px] shadow-[0_10px_30px_rgba(1,13,36,0.08)]"
            : "pt-5 px-6 max-[640px]:pt-3 max-[640px]:px-3.5"
        }`}
      >
        <div
          className={`max-w-[1480px] mx-auto flex items-center justify-between gap-6 transition-all duration-350 ${
            isSticky
              ? "rounded-none bg-transparent border-transparent py-3.5 px-6"
              : "rounded-full bg-tv-navy-2/72 border border-white/20 backdrop-blur-[14px] py-3 pr-[18px] pl-[26px]"
          }`}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 h-9 shrink-0"
            aria-label="Techvelia Home"
          >
            <Image
              src="/assets/logo-dark.png"
              alt="Techvelia Logo"
              width={906}
              height={215}
              priority
              className={`h-[34px] w-auto object-contain ${
                isSticky ? "hidden" : "block"
              }`}
            />
            <Image
              src="/assets/logo-light.png"
              alt="Techvelia Logo"
              width={906}
              height={215}
              priority
              className={`h-[34px] w-auto object-contain ${
                isSticky ? "block" : "hidden"
              }`}
            />
          </Link>

          <nav
            className="hidden min-[1121px]:flex items-center gap-1"
            aria-label="Main Navigation"
          >
            <Link href="/" className={getNavLinkClass(isActivePath("/"))}>
              Home
            </Link>

            <Link
              href="/about"
              className={getNavLinkClass(isActivePath("/about"))}
            >
              About
            </Link>

            {/* Mega Services Dropdown */}
            <div
              ref={servicesWrapRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                href="/services"
                onClick={closeServicesMenu}
                aria-expanded={servicesOpen}
                className={getNavLinkClass(isActivePath("/services"))}
              >
                Services
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  className={`transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </Link>
              <div
                className={`absolute top-full pt-3 -left-24 w-[680px] transition-all duration-200 ${
                  servicesOpen
                    ? "opacity-100 visible translate-y-0 pointer-events-auto"
                    : "opacity-0 invisible translate-y-2.5 pointer-events-none"
                }`}
              >
                <div className="bg-white rounded-2xl p-5 shadow-[0_24px_60px_rgba(1,13,36,0.18)] border border-tv-navy/8">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="px-3 pb-2 mb-1.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-tv-blue border-b border-tv-navy/8">
                        Web Development
                      </div>
                      {WEB_SERVICES.map((item) => (
                        <Link
                          key={item.slug}
                          href={`/services/${item.slug}`}
                          onClick={closeServicesMenu}
                          className={dropdownItemClass}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                    <div>
                      <div className="px-3 pb-2 mb-1.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-tv-blue border-b border-tv-navy/8">
                        SEO &amp; Growth
                      </div>
                      {GROWTH_SERVICES.map((item) => (
                        <Link
                          key={item.slug}
                          href={`/services/${item.slug}`}
                          onClick={closeServicesMenu}
                          className={dropdownItemClass}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                    <div>
                      <div className="px-3 pb-2 mb-1.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-tv-blue border-b border-tv-navy/8">
                        UI, Brand &amp; Care
                      </div>
                      {BRAND_SERVICES.map((item) => (
                        <Link
                          key={item.slug}
                          href={`/services/${item.slug}`}
                          onClick={closeServicesMenu}
                          className={dropdownItemClass}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-tv-navy/8 flex items-center justify-between px-2">
                    <span className="text-[0.82rem] text-tv-body">
                      Need a high-speed website, WordPress build, or LMS portal?
                    </span>
                    <Link
                      href="/services"
                      onClick={closeServicesMenu}
                      className="font-display text-[0.82rem] font-bold text-tv-blue hover:underline underline-offset-4"
                    >
                      View All 9 Services &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/industries"
              className={getNavLinkClass(isActivePath("/industries"))}
            >
              Industries
            </Link>

            <Link
              href="/case-studies"
              className={getNavLinkClass(isActivePath("/case-studies"))}
            >
              Case Studies
            </Link>

            <Link
              href="/insights"
              className={getNavLinkClass(isActivePath("/insights"))}
            >
              Blogs
            </Link>

            <Link
              href="/contact"
              className={getNavLinkClass(isActivePath("/contact"))}
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-[18px]">
            <Link
              href="/contact"
              className="group hidden min-[641px]:inline-flex items-center gap-3"
            >
              <span
                className="w-11 h-11 rounded-full bg-tv-blue text-white inline-flex items-center justify-center shadow-blue transition-transform duration-250 group-hover:scale-106"
                aria-hidden="true"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </span>
              <span className="flex flex-col leading-[1.25]">
                <span
                  className={`text-[0.72rem] ${
                    isSticky ? "text-tv-muted" : "text-white/56"
                  }`}
                >
                  Get Started
                </span>
                <span
                  className={`font-display text-[0.92rem] font-bold ${
                    isSticky ? "text-tv-heading" : "text-white"
                  }`}
                >
                  Start a Project
                </span>
              </span>
            </Link>

            <button
              type="button"
              id="drawerOpenBtn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open agency overview drawer"
              className={`w-11 h-11 rounded-full inline-flex flex-col items-center justify-center gap-[5px] border transition-all duration-250 hover:bg-tv-blue hover:border-tv-blue hover:text-white ${
                isSticky
                  ? "text-tv-heading border-tv-navy/10"
                  : "text-white border-white/22"
              }`}
            >
              <span className="w-5 h-[2px] bg-current rounded-sm" />
              <span className="w-[14px] h-[2px] bg-current rounded-sm self-end mr-[11px]" />
              <span className="w-5 h-[2px] bg-current rounded-sm" />
            </button>
          </div>
        </div>
      </header>

      {/* Off-Canvas Side Drawer Backdrop */}
      <div
        id="drawerBackdrop"
        onClick={() => setDrawerOpen(false)}
        className={`fixed inset-0 bg-tv-navy/65 backdrop-blur-[4px] z-[1100] transition-all duration-300 ${
          drawerOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Off-Canvas Side Drawer */}
      <aside
        id="sideDrawer"
        aria-hidden={!drawerOpen}
        className={`fixed top-0 right-0 w-[min(400px,92vw)] h-[100dvh] bg-white z-[1110] p-8 px-[30px] overflow-y-auto flex flex-col gap-[26px] transition-transform duration-380 ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between pb-[18px] border-b border-tv-navy/8">
          <Link
            href="/"
            onClick={() => setDrawerOpen(false)}
            className="inline-flex items-center h-9"
          >
            <Image
              src="/assets/logo-light.png"
              alt="Techvelia"
              width={906}
              height={215}
              className="h-[34px] w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            id="drawerCloseBtn"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close drawer"
            className="w-10 h-10 rounded-full bg-tv-surface text-tv-heading inline-flex items-center justify-center hover:bg-tv-blue hover:text-white transition-colors"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav
          className="flex min-[1121px]:hidden flex-col gap-1 pb-[18px] border-b border-tv-navy/8"
          aria-label="Mobile Navigation"
        >
          {MOBILE_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setDrawerOpen(false)}
              className={`px-3 py-2.5 rounded-[10px] font-display font-semibold transition-colors ${
                isActivePath(item.href)
                  ? "bg-tv-blue-soft text-tv-blue"
                  : "text-tv-heading hover:bg-tv-blue-soft hover:text-tv-blue"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div>
          <h4 className="font-display text-[1.05rem] font-bold text-tv-heading mb-2">
            Built for Business. Designed for Growth.
          </h4>
          <p className="text-[0.92rem] text-tv-body">
            Techvelia delivers custom Next.js and WordPress platforms optimized
            for Core Web Vitals, LMS portals, Technical SEO, and growth systems.
          </p>
        </div>

        <div>
          <h4 className="font-display text-[1.05rem] font-bold text-tv-heading mb-2.5">
            Core Digital Capabilities
          </h4>
          <div className="grid gap-2.5">
            <Link
              href="/services/website-design-development"
              onClick={() => setDrawerOpen(false)}
              className="block px-4 py-3.5 rounded-[14px] bg-tv-surface border border-tv-navy/8 hover:border-tv-blue/30 transition-colors"
            >
              <strong className="block font-display text-tv-heading text-[0.95rem]">
                Websites, WordPress &amp; LMS
              </strong>
              <span className="text-[0.84rem] text-tv-body">
                Fast Next.js sites, Elementor Pro builds, e-commerce &amp; course portals.
              </span>
            </Link>
            <Link
              href="/services/seo-services"
              onClick={() => setDrawerOpen(false)}
              className="block px-4 py-3.5 rounded-[14px] bg-tv-surface border border-tv-navy/8 hover:border-tv-blue/30 transition-colors"
            >
              <strong className="block font-display text-tv-heading text-[0.95rem]">
                Technical SEO &amp; Paid Growth
              </strong>
              <span className="text-[0.84rem] text-tv-body">
                Schema architecture, organic ranking + Meta, Google &amp; YouTube Ads.
              </span>
            </Link>
            <Link
              href="/services/branding-creative-design"
              onClick={() => setDrawerOpen(false)}
              className="block px-4 py-3.5 rounded-[14px] bg-tv-surface border border-tv-navy/8 hover:border-tv-blue/30 transition-colors"
            >
              <strong className="block font-display text-tv-heading text-[0.95rem]">
                UI/UX, Branding &amp; Copywriting
              </strong>
              <span className="text-[0.84rem] text-tv-body">
                Design systems, brand identity, landing copy &amp; conversion assets.
              </span>
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-display text-[1.05rem] font-bold text-tv-heading mb-2.5">
            Connect With Us
          </h4>
          <div className="grid gap-3">
            <a
              href="https://techvelia.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-[0.92rem] text-tv-heading hover:text-tv-blue"
            >
              <span className="w-9 h-9 rounded-full bg-tv-blue-soft text-tv-blue inline-flex items-center justify-center shrink-0">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </span>
              <span>https://techvelia.com/</span>
            </a>
            <a
              href="mailto:hello@techvelia.com"
              className="flex items-center gap-3 text-[0.92rem] text-tv-heading hover:text-tv-blue"
            >
              <span className="w-9 h-9 rounded-full bg-tv-blue-soft text-tv-blue inline-flex items-center justify-center shrink-0">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <span>hello@techvelia.com</span>
            </a>
          </div>
        </div>

        <Link
          href="/contact"
          onClick={() => setDrawerOpen(false)}
          className="tv-btn-pill justify-between"
        >
          Start a Project
          <span className="tv-btn-pill__icon">
            <ChevronRightIcon />
          </span>
        </Link>
      </aside>
    </>
  );
}
