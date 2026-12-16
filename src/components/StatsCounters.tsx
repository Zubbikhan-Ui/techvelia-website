"use client";

import React, { useEffect, useRef, useState } from "react";
import { MARKETING_STATS } from "@/data/marketing";

export function StatsCounters() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState<number[]>(() =>
    MARKETING_STATS.map(() => 0)
  );
  const startedRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (startedRef.current) return;
        if (entries.some((e) => e.isIntersecting)) {
          startedRef.current = true;
          const duration = 1200;
          const start = performance.now();

          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setCounts(MARKETING_STATS.map((s) => Math.round(s.target * eased)));
            if (p < 1) requestAnimationFrame(tick);
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-4 max-[960px]:grid-cols-2 gap-6 pb-[58px] border-b border-white/14 mb-[72px]"
    >
      {MARKETING_STATS.map((stat, idx) => (
        <div key={stat.label} className="text-center">
          <div className="font-counter text-[clamp(2.8rem,5vw,4.75rem)] font-bold leading-[1.05] text-white mb-2">
            <span>{counts[idx]}</span>
            {stat.suffix && (
              <span className="text-tv-blue-sky">{stat.suffix}</span>
            )}
          </div>
          <div className="text-[0.84rem] font-semibold tracking-[0.14em] uppercase text-white/56">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
