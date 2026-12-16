"use client";

import React from "react";
import Link from "next/link";
import { useSite } from "./SiteContext";
import { ChevronRightIcon } from "./Icons";

export function DetailModal() {
  const { activeModal, closeModal, requestModalService } = useSite();
  const isOpen = Boolean(activeModal);

  const contactHref = activeModal?.serviceOption
    ? `/contact?service=${encodeURIComponent(activeModal.serviceOption)}`
    : "/contact";

  return (
    <div
      id="detailModal"
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
      className={`fixed inset-0 z-[1200] bg-tv-navy/72 backdrop-blur-[6px] flex items-center justify-center p-5 transition-all duration-280 ${
        isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
      }`}
    >
      <div
        className={`w-[min(680px,100%)] max-h-[88dvh] overflow-y-auto bg-white rounded-[28px] p-9 shadow-[0_30px_80px_rgba(1,13,36,0.35)] relative transition-transform duration-300 ${
          isOpen ? "translate-y-0 scale-100" : "translate-y-4 scale-98"
        }`}
      >
        <div className="flex items-start justify-between gap-4 mb-[18px]">
          <div>
            <span
              id="modalBadge"
              className="inline-block text-[0.74rem] font-bold uppercase tracking-[0.14em] py-[5px] px-3 rounded-full bg-tv-blue-soft text-tv-blue mb-2"
            >
              {activeModal?.categoryLabel ?? "Techvelia Marketing"}
            </span>
            <h3
              id="modalTitle"
              className="font-display text-[1.75rem] font-bold text-tv-heading leading-[1.2]"
            >
              {activeModal?.title ?? "Service Title"}
            </h3>
          </div>
          <button
            type="button"
            id="modalCloseBtn"
            onClick={closeModal}
            aria-label="Close modal"
            className="w-10 h-10 rounded-full bg-tv-surface text-tv-heading inline-flex items-center justify-center shrink-0 hover:bg-tv-blue hover:text-white transition-colors"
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

        <p id="modalDesc" className="text-tv-body mb-[22px]">
          {activeModal?.desc}
        </p>

        <ul
          id="modalFeatures"
          className="grid grid-cols-2 max-[640px]:grid-cols-1 gap-x-[18px] gap-y-2.5 mb-7"
        >
          {activeModal?.features.map((feat) => (
            <li
              key={feat}
              className="flex items-start gap-2.5 text-[0.92rem] text-tv-heading py-2.5 px-3 rounded-xl bg-tv-surface"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                className="text-tv-blue mt-0.5 shrink-0"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href={contactHref}
            id="modalActionBtn"
            onClick={requestModalService}
            className="tv-btn-pill"
          >
            Request Free Web Audit
            <span className="tv-btn-pill__icon">
              <ChevronRightIcon />
            </span>
          </Link>

          {activeModal?.slug && (
            <Link
              href={`/services/${activeModal.slug}`}
              onClick={closeModal}
              className="font-display text-[0.88rem] font-bold text-tv-blue hover:underline underline-offset-4"
            >
              Open Full Service Page &rarr;
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
