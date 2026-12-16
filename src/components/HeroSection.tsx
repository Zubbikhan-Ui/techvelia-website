"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const artRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const artwork = artRef.current;
    if (!hero || !artwork) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let rafId = 0;

    const resetTilt = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      artwork.style.setProperty("--tv-tilt-x", "0deg");
      artwork.style.setProperty("--tv-tilt-y", "0deg");
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (motion.matches || !finePointer.matches || event.pointerType === "touch") {
        return;
      }
      if (rafId) cancelAnimationFrame(rafId);
      const { clientX, clientY } = event;
      rafId = requestAnimationFrame(() => {
        const box = hero.getBoundingClientRect();
        const x = (clientX - box.left) / box.width - 0.5;
        const y = (clientY - box.top) / box.height - 0.5;
        artwork.style.setProperty("--tv-tilt-x", `${(y * -7).toFixed(2)}deg`);
        artwork.style.setProperty("--tv-tilt-y", `${(x * 9).toFixed(2)}deg`);
        rafId = 0;
      });
    };

    hero.addEventListener("pointermove", handlePointerMove, { passive: true });
    hero.addEventListener("pointerleave", resetTilt);
    window.addEventListener("blur", resetTilt);
    motion.addEventListener("change", resetTilt);

    return () => {
      resetTilt();
      hero.removeEventListener("pointermove", handlePointerMove);
      hero.removeEventListener("pointerleave", resetTilt);
      window.removeEventListener("blur", resetTilt);
      motion.removeEventListener("change", resetTilt);
    };
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="tv-hero"
      aria-labelledby="tv-hero-heading"
    >
      <div className="tv-grid-floor" aria-hidden="true" />
      <div className="tv-hero-inner">
        <div className="tv-hero-copy">
          <h1 id="tv-hero-heading">
            Built for Business.
            <span>Designed for Growth.</span>
          </h1>
          <p>
            Intelligent software, powerful websites and performance-driven
            digital solutions for modern businesses.
          </p>
          <div className="tv-hero-actions">
            <Link className="tv-button tv-button-primary" href="/services">
              Explore Our Solutions{" "}
              <span className="tv-arrow" aria-hidden="true">
                &#8599;
              </span>
            </Link>
            <Link className="tv-button tv-button-secondary" href="/contact">
              Start a Project{" "}
              <span className="tv-arrow" aria-hidden="true">
                &rarr;
              </span>
            </Link>
          </div>
        </div>

        <div className="tv-hero-art" ref={artRef} aria-hidden="true">
          <div className="tv-art-halo" />
          <div className="tv-art-scene">
            <div className="tv-logo-float">
              <Image
                src="/assets/techvelia-3d-logo.webp"
                alt=""
                width={1254}
                height={1254}
                priority
                sizes="(max-width: 480px) 360px, (max-width: 900px) 500px, 600px"
                className="tv-hero-logo"
              />
            </div>
            <div className="tv-logo-shadow" />
            <div className="tv-pedestal">
              <div className="tv-pedestal-base" />
              <div className="tv-pedestal-upper" />
              <div className="tv-pedestal-light" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
