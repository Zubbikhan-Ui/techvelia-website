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
  { href: "/technologies", label: "Technologies" },
  { href: "/industries", label: "Industries" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/insights", label: "Blogs" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const drawerRef = React.useRef<HTMLDialogElement>(null);
  const drawerTriggerRef = React.useRef<HTMLButtonElement>(null);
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
    const frame = window.requestAnimationFrame(() => {
      setServicesOpen(false);
      setDrawerOpen(false);
    });
    return () => window.cancelAnimationFrame(frame);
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

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;
    if (drawerOpen && !drawer.open) drawer.showModal();
    if (!drawerOpen && drawer.open) drawer.close();
  }, [drawerOpen]);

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
    `inline-flex items-center gap-[5px] whitespace-nowrap px-3.5 max-[1360px]:px-2 max-[1240px]:px-1.5 py-2.5 font-display text-[0.84rem] max-[1240px]:text-xs font-semibold tracking-[0.06em] uppercase rounded-full transition-colors ${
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
          className={`w-full min-w-0 max-w-[1480px] mx-auto flex items-center justify-between gap-3 min-[1361px]:gap-6 transition-all duration-350 ${
            isSticky
              ? "rounded-none bg-transparent border-transparent py-3.5 px-6 max-[640px]:px-4"
              : "rounded-full bg-tv-navy-2/72 border border-white/20 backdrop-blur-[14px] py-3 pr-[18px] pl-[26px] max-[640px]:px-4"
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
            className="hidden min-[1121px]:flex items-center min-[1241px]:gap-1"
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
              href="/technologies"
              className={getNavLinkClass(isActivePath("/technologies"))}
            >
              Technologies
            </Link>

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
              ref={drawerTriggerRef}
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation"
              aria-haspopup="dialog"
              aria-expanded={drawerOpen}
              aria-controls="sideDrawer"
              className={`w-11 h-11 shrink-0 rounded-full inline-flex flex-col items-center justify-center gap-[5px] border transition-all duration-250 hover:bg-tv-blue hover:border-tv-blue hover:text-white ${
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

      <dialog
        id="sideDrawer"
        ref={drawerRef}
        aria-labelledby="drawerTitle"
        onClose={() => {
          setDrawerOpen(false);
          drawerTriggerRef.current?.focus();
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right ||
              event.clientY < bounds.top || event.clientY > bounds.bottom) {
            setDrawerOpen(false);
          }
        }}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(400px,100vw)] max-w-none overflow-y-auto bg-white p-6 text-tv-heading backdrop:bg-tv-navy/65"
      >
        <div className="flex items-center justify-between gap-3 border-b border-tv-navy/8 pb-4">
          <h2 id="drawerTitle" className="font-display text-xl font-bold">Menu</h2>
          <button
            type="button"
            autoFocus
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation"
            className="inline-flex size-11 items-center justify-center rounded-full bg-tv-surface hover:bg-tv-blue hover:text-white"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav className="my-5 grid gap-1" aria-label="Site navigation">
          {MOBILE_LINKS.filter((item) => item.href !== "/contact").map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setDrawerOpen(false)}
              aria-current={isActivePath(item.href) ? "page" : undefined}
              className={`min-h-11 rounded-lg px-3 py-2.5 font-display font-semibold ${isActivePath(item.href)
                ? "bg-tv-blue-soft text-tv-blue"
                : "hover:bg-tv-blue-soft hover:text-tv-blue"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" onClick={() => setDrawerOpen(false)} className="tv-btn-pill justify-between">
          Start a Project
          <span className="tv-btn-pill__icon"><ChevronRightIcon /></span>
        </Link>
      </dialog>
    </>
  );
}
