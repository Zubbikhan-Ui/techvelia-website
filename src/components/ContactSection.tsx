"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { technologyServices } from "@/data/technologies";
import { phoneError, validPhone } from "@/lib/contact-phone";
import { useSite } from "./SiteContext";
import { ScrollReveal } from "./ScrollReveal";
import { ChevronRightIcon } from "./Icons";

function ServiceParamSync() {
  const searchParams = useSearchParams();
  const { setSelectedService } = useSite();
  const serviceParam = searchParams.get("service");

  useEffect(() => {
    if (serviceParam) {
      setSelectedService(serviceParam);
    }
  }, [serviceParam, setSelectedService]);

  return null;
}

export function ContactSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const { selectedService, setSelectedService } = useSite();
  const isTechnology = technologyServices.some(item => item.title === selectedService);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [invalidPhone, setInvalidPhone] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validPhone(phone)) {
      setFeedback(null);
      setInvalidPhone(true);
      e.currentTarget.querySelector<HTMLInputElement>("#contactPhone")?.focus();
      return;
    }
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback({
        type: "error",
        text: "Please fill in your name, email, and project details.",
      });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service: selectedService,
          company: websiteUrl.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setFeedback({
          type: "error",
          text: data.error || "Something went wrong. Please try again.",
        });
      } else {
        setFeedback({
          type: "success",
          text:
            data.message ||
            `Thank you, ${name.trim()}! Our Techvelia team received your project inquiry.`,
        });
        setName("");
        setEmail("");
        setPhone("");
        setWebsiteUrl("");
        setMessage("");
        setSelectedService("");
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Network error. Please try submitting again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass =
    "w-full py-4 px-5 rounded-[14px] border-[1.5px] border-transparent bg-tv-input font-body text-[0.95rem] text-tv-heading placeholder:text-tv-muted transition-all focus:outline-none focus:bg-white focus:border-tv-blue focus:shadow-[0_0_0_4px_rgba(0,75,250,0.12)]";

  return (
    <section
      id="contact"
      className={
        standalone
          ? "scroll-mt-20 py-24 max-[960px]:py-16 bg-tv-surface"
          : "tv-contact-bg py-24 max-[960px]:py-16 relative"
      }
    >
      <Suspense fallback={null}>
        <ServiceParamSync />
      </Suspense>

      <div className="tv-container grid grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] max-[960px]:grid-cols-1 items-start gap-[54px]">
        <ScrollReveal>
          <div
            className={`tv-eyebrow ${standalone ? "" : "tv-eyebrow--dark"}`}
          >
            Start a Project
          </div>
          <h2
            className={`font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.15] tracking-[-0.02em] ${
              standalone ? "text-tv-heading" : "text-white"
            }`}
          >
            Tell us about your project
          </h2>
          <p
            className={`mt-4 text-[1.05rem] ${
              standalone ? "text-tv-body" : "text-white/76"
            }`}
          >
            Share what you want to build or improve, and we’ll get back to you about next steps.
          </p>

          <div className="grid gap-6 mt-[38px]">
            <div className="flex items-center gap-[18px]">
              <span className="w-[60px] h-[60px] rounded-full bg-tv-blue text-white inline-flex items-center justify-center shrink-0 shadow-blue">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </span>
              <div>
                <span
                  className={`block text-[0.84rem] ${
                    standalone ? "text-tv-muted" : "text-white/56"
                  }`}
                >
                  Direct Inquiries
                </span>
                <strong
                  className={`block font-display text-[1.12rem] ${
                    standalone ? "text-tv-heading" : "text-white"
                  }`}
                >
                  techvelia.com · hello@techvelia.com
                </strong>
              </div>
            </div>

            <div className="flex items-center gap-[18px]">
              <span className="w-[60px] h-[60px] rounded-full bg-tv-blue text-white inline-flex items-center justify-center shrink-0 shadow-blue">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </span>
              <div>
                <span
                  className={`block text-[0.84rem] ${
                    standalone ? "text-tv-muted" : "text-white/56"
                  }`}
                >
                  Core Specialties
                </span>
                <strong
                  className={`block font-display text-[1.12rem] ${
                    standalone ? "text-tv-heading" : "text-white"
                  }`}
                >
                  Custom Web · WordPress &amp; Elementor · LMS · SEO &amp; Ads
                </strong>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal
          className={`bg-white rounded-[30px] py-[52px] px-[52px] max-[960px]:py-9 max-[960px]:px-7 shadow-float relative z-[5] border border-tv-navy/8 ${
            standalone ? "" : "-mb-[150px] max-[960px]:-mb-[90px]"
          }`}
        >
          <div className="text-[0.82rem] font-bold uppercase tracking-[0.2em] text-tv-blue mb-1.5">
            {isTechnology ? "Techvelia Technologies" : "Techvelia Marketing"}
          </div>
          <h3 className="font-display text-[2rem] font-bold text-tv-heading mb-[26px]">
            Start a Project
          </h3>

          <form
            id="contactForm"
            onSubmit={handleSubmit}
            className="grid gap-4"
            noValidate
          >
            <div className="grid grid-cols-2 max-[640px]:grid-cols-1 gap-4">
              <div className="grid gap-1.5">
                <label htmlFor="contactName" className="text-sm font-semibold text-tv-heading">Full name (required)</label>
                <input
                  type="text"
                  id="contactName"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={fieldClass}
                  placeholder="Your Full Name"
                  required
                />
              </div>
              <div className="grid gap-1.5">
                <label htmlFor="contactEmail" className="text-sm font-semibold text-tv-heading">Work email (required)</label>
                <input
                  type="email"
                  id="contactEmail"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={fieldClass}
                  placeholder="Work Email Address"
                  required
                />
              </div>
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="contactPhone" className="text-sm font-semibold text-tv-heading">
                WhatsApp or mobile number (required)
              </label>
              <input
                id="contactPhone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                maxLength={32}
                value={phone}
                onChange={(event) => {
                  setPhone(event.target.value);
                  setInvalidPhone(false);
                }}
                aria-invalid={invalidPhone}
                aria-describedby={invalidPhone ? "contactPhoneError" : undefined}
                className={fieldClass}
                placeholder="Include your country code, e.g. +44 7700 900123"
              />
              {invalidPhone && <p id="contactPhoneError" role="alert" className="text-sm text-red-700">{phoneError}</p>}
            </div>

            <div className="grid grid-cols-2 max-[640px]:grid-cols-1 gap-4">
              <div className="grid gap-1.5">
                <label htmlFor="contactService" className="text-sm font-semibold text-tv-heading">Service (optional)</label>
                <select
                  id="contactService"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className={fieldClass}
                >
                  <option value="">Select a Service</option>
                  <optgroup label="Techvelia Technologies">
                    {technologyServices.map(({ title }) => (
                      <option key={title} value={title}>{title}</option>
                    ))}
                  </optgroup>
                  <optgroup label="Web Development & Portals">
                    <option value="Website Design & Development">
                      Custom Website Design &amp; Development
                    </option>
                    <option value="WordPress & Elementor">
                      WordPress &amp; Elementor Pro Builds
                    </option>
                    <option value="LMS & E-Learning">
                      LMS &amp; E-Learning Web Portals
                    </option>
                  </optgroup>
                  <optgroup label="SEO, Strategy & Traffic">
                    <option value="Search Engine Optimization (SEO)">
                      Technical &amp; Local SEO
                    </option>
                    <option value="Digital Marketing Strategy">
                      Web Strategy &amp; Conversion CRO
                    </option>
                    <option value="Paid Advertising & PPC">
                      Paid Ads &amp; Custom Landing Pages
                    </option>
                  </optgroup>
                  <optgroup label="UI Design, Social & Web Care">
                    <option value="Branding & Creative Design">
                      Web UI Systems &amp; Brand Identity
                    </option>
                    <option value="Social Media Marketing">
                      Social Media Marketing
                    </option>
                    <option value="Content & Digital Solutions">
                      Web Copywriting &amp; Maintenance
                    </option>
                  </optgroup>
                </select>
              </div>

              <div className="grid gap-1.5">
                <label htmlFor="contactCompany" className="text-sm font-semibold text-tv-heading">Website or brand (optional)</label>
                <input
                  type="text"
                  id="contactCompany"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  className={fieldClass}
                  placeholder="Current Website URL or Brand"
                />
              </div>
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="contactMessage" className="text-sm font-semibold text-tv-heading">Project details (required)</label>
              <textarea
                id="contactMessage"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={`${fieldClass} min-h-[126px] resize-y`}
                placeholder={isTechnology ? "Tell us about your workflow, team and locations..." : "Tell us about your website, LMS or growth goals..."}
                required
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 mt-1.5">
              <button
                type="submit"
                id="contactSubmitBtn"
                disabled={submitting}
                className="tv-btn-pill disabled:opacity-70"
              >
                {submitting ? "Sending..." : "Send Project Inquiry"}
                <span className="tv-btn-pill__icon">
                  <ChevronRightIcon />
                </span>
              </button>

              {feedback && (
                <span
                  id="formFeedback"
                  role="status"
                  className={`text-[0.9rem] font-semibold ${
                    feedback.type === "error"
                      ? "text-[#c82333]"
                      : "text-[#0b7a4b]"
                  }`}
                >
                  {feedback.text}
                </span>
              )}
            </div>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
