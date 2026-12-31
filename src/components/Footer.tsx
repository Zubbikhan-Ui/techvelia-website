"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { ChevronRightIcon } from "./Icons";
import type { ServiceSlug } from "@/data/marketing";

const FOOTER_GROWTH: { slug: ServiceSlug; label: string }[] = [
  { slug: "digital-marketing-strategy", label: "Digital Marketing Strategy" },
  { slug: "paid-advertising", label: "Paid Ads (Meta, Google, TikTok)" },
  { slug: "seo-services", label: "Technical & Local SEO" },
  { slug: "social-media-marketing", label: "Social Media Marketing" },
  { slug: "content-digital-solutions", label: "Copywriting & Content" },
];

const FOOTER_WEB: { slug: ServiceSlug; label: string }[] = [
  { slug: "website-design-development", label: "Website Design & Dev" },
  { slug: "wordpress-elementor", label: "WordPress & Elementor" },
  { slug: "lms-elearning", label: "LMS & E-Learning Portals" },
  { slug: "branding-creative-design", label: "Branding & Creative Design" },
];

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMsg, setNewsletterMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail.trim() }),
      });
      const data = await res.json();
      setNewsletterMsg(
        data.ok
          ? data.message
          : data.error || "Please enter a valid email address."
      );
      if (data.ok) setNewsletterEmail("");
    } catch {
      setNewsletterMsg("Unable to subscribe right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-tv-footer text-white/76 pt-px relative">
      {/* Overlapping CTA Banner */}
      <div className="tv-container -mt-[78px] mb-[76px] relative z-[4]">
        <ScrollReveal className="tv-footer-cta-bg rounded-[28px] py-[46px] px-[52px] max-[640px]:py-[34px] max-[640px]:px-6 grid grid-cols-[minmax(0,1.35fr)_auto] max-[960px]:grid-cols-1 items-center gap-8 shadow-[0_28px_64px_rgba(0,75,250,0.32)] relative overflow-hidden">
          <div>
            <div className="text-[0.78rem] font-bold tracking-[0.22em] uppercase text-white/84 mb-2.5">
              Techvelia · Technology. Creativity. Growth.
            </div>
            <h2 className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-[1.18] text-white">
              Ready to Build Smarter and Grow Further Online?
            </h2>
            <p className="mt-2.5 text-white/86 max-w-[580px]">
              Custom Next.js builds, WordPress &amp; Elementor, LMS portals, and
              Technical SEO — request a consultation or website audit today.
            </p>
          </div>
          <div>
            <Link href="/contact" className="tv-btn-pill tv-btn-pill--dark">
              Start a Project
              <span className="tv-btn-pill__icon">
                <ChevronRightIcon />
              </span>
            </Link>
          </div>
        </ScrollReveal>
      </div>

      {/* Main 4-Column Footer */}
      <div className="tv-container">
        <div className="grid grid-cols-[1.45fr_1fr_1fr_1.1fr] max-[1120px]:grid-cols-2 max-[640px]:grid-cols-1 gap-11 pb-16">
          <div>
            <Link href="/" className="inline-flex items-center h-9">
              <Image
                src="/assets/logo-dark.png"
                alt="Techvelia"
                width={906}
                height={215}
                className="h-[34px] w-auto object-contain"
              />
            </Link>
            <p className="my-5 mb-6 text-[0.94rem] text-white/76 max-w-[340px]">
              Built for What&apos;s Next — digital platforms, fast Next.js and
              WordPress websites, LMS portals, Technical SEO, and growth
              marketing built to perform.
            </p>

            <form
              id="newsletterForm"
              onSubmit={handleSubscribe}
              className="flex items-center bg-white rounded-full p-[5px] pl-5 max-w-[340px]"
            >
              <input
                type="email"
                id="newsletterEmail"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Get Web & SEO speed tips"
                required
                aria-label="Newsletter email"
                className="flex-1 border-none outline-none bg-transparent font-body text-[0.9rem] text-tv-heading min-w-0"
              />
              <button
                type="submit"
                disabled={submitting}
                aria-label="Subscribe to newsletter"
                className="w-[42px] h-[42px] rounded-full bg-tv-blue text-white inline-flex items-center justify-center shrink-0 hover:bg-tv-navy transition-colors"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </form>
            {newsletterMsg && (
              <span
                id="newsletterFeedback"
                className="block mt-2 text-[0.82rem] text-tv-blue-light"
              >
                {newsletterMsg}
              </span>
            )}
          </div>

          <div>
            <h4 className="font-display text-[1.2rem] font-bold text-white mb-5">
              <Link
                href="/services"
                className="hover:text-tv-blue-light transition-colors"
              >
                Web &amp; UI
              </Link>
            </h4>
            <ul className="grid gap-[11px]">
              {FOOTER_WEB.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="text-[0.93rem] text-white/76 inline-flex items-center gap-2 hover:text-tv-blue-light hover:translate-x-[3px] transition-all"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/case-studies"
                  className="text-[0.93rem] text-white/76 inline-flex items-center gap-2 hover:text-tv-blue-light hover:translate-x-[3px] transition-all"
                >
                  Web Case Studies
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-[1.2rem] font-bold text-white mb-5">
              <Link
                href="/services"
                className="hover:text-tv-blue-light transition-colors"
              >
                SEO &amp; Growth
              </Link>
            </h4>
            <ul className="grid gap-[11px]">
              {FOOTER_GROWTH.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="text-[0.93rem] text-white/76 inline-flex items-center gap-2 hover:text-tv-blue-light hover:translate-x-[3px] transition-all"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-[1.2rem] font-bold text-white mb-5">
              Agency
            </h4>
            <ul className="grid gap-[11px]">
              <li className="flex items-start gap-3 text-[0.93rem] text-white/76">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-tv-blue-sky mt-1 shrink-0"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <a
                  href="https://techvelia.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-tv-blue-light transition-colors"
                >
                  https://techvelia.com/
                </a>
              </li>
              <li className="flex items-start gap-3 text-[0.93rem] text-white/76">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-tv-blue-sky mt-1 shrink-0"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <a
                  href="mailto:hello@techvelia.com"
                  className="hover:text-tv-blue-light transition-colors"
                >
                  hello@techvelia.com
                </a>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[0.93rem] text-white/76 inline-flex items-center gap-2 hover:text-tv-blue-light hover:translate-x-[3px] transition-all"
                >
                  About Techvelia
                </Link>
              </li>
              <li>
                <Link
                  href="/industries"
                  className="text-[0.93rem] text-white/76 inline-flex items-center gap-2 hover:text-tv-blue-light hover:translate-x-[3px] transition-all"
                >
                  Industries We Grow
                </Link>
              </li>
              <li>
                <Link
                  href="/insights"
                  className="text-[0.93rem] text-white/76 inline-flex items-center gap-2 hover:text-tv-blue-light hover:translate-x-[3px] transition-all"
                >
                  SEO &amp; Growth Insights
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Divider & Back to Top */}
        <div className="relative border-t border-white/12 pt-7 pb-8">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="absolute -top-[22px] left-1/2 -translate-x-1/2 w-11 h-11 rounded-xl bg-tv-blue text-white inline-flex items-center justify-center shadow-blue hover:bg-tv-blue-bright hover:-translate-y-[3px] transition-all"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="m18 15-6-6-6 6" />
            </svg>
          </button>

          <div className="flex flex-wrap items-center justify-between gap-4 text-[0.88rem] text-white/56">
            <span>
              &copy; 2026 Techvelia Marketing. All rights reserved. Digital
              Growth. Real Impact.
            </span>
            <div className="flex flex-wrap gap-[22px]">
              <Link
                href="/services"
                className="hover:text-white transition-colors"
              >
                Services
              </Link>
              <Link href="/technologies" className="hover:text-white transition-colors">
                Technologies
              </Link>
              <Link
                href="/case-studies"
                className="hover:text-white transition-colors"
              >
                Case Studies
              </Link>
              <Link
                href="/industries"
                className="hover:text-white transition-colors"
              >
                Industries
              </Link>
              <Link
                href="/insights"
                className="hover:text-white transition-colors"
              >
                Insights
              </Link>
              <Link
                href="/contact"
                className="hover:text-white transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
