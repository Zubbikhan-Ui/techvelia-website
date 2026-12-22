# Techvelia — Official Multi-Page Website (Next.js 16 + Tailwind CSS v4)

**Built for Business. Designed for Growth.** | *Technology. Creativity. Growth.*  
Live Preview: [https://techvelia-website.vercel.app](https://techvelia-website.vercel.app)

High-performance Next.js App Router website for **Techvelia**, featuring brand-led 3D visuals, multi-page route architecture, custom service playbooks, interactive filters, technical SEO schema, and server-side API form endpoints.

---

## Performance & Architecture Highlights

- **Next.js 16.5 App Router + Turbopack (`○ /`):** Static prerendered routes across 29 built paths (`/`, `/about`, `/services`, 9 `/services/[slug]` pages, `/industries`, `/case-studies`, `/insights` + 4 `/insights/[slug]` playbooks, `/contact`, `/sitemap.xml`, `/robots.txt`).
- **Automatic AVIF & WebP Images (`next/image`):** Configured in `next.config.ts` (`formats: ["image/avif", "image/webp"]`), targeting 95+ Lighthouse Performance and optimized for Core Web Vitals (LCP, INP, CLS).
- **Self-Hosted Fonts (`next/font/google`):** `Outfit`, `DM Sans`, and `Kumbh Sans` with `display: "swap"` to eliminate external font latency and prevent layout shift.
- **Tailwind CSS v4 Design System:** Custom color and shadow tokens (`#004BFA`, `#010D24`, `#081326`), glassmorphism floating pill navigation, 3D floating hero emblem with pointer tilt, notched cards, rotating circular stamp seal, hexagonal selector, and equalized section spacing.
- **Built-in Next.js API Routes:**
  - `POST /api/contact` (`src/app/api/contact/route.ts`) — Validated consultation and web audit submission endpoint.
  - `POST /api/newsletter` (`src/app/api/newsletter/route.ts`) — Validated newsletter subscription endpoint.

---

## Quick Start

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build for production & start server
npm run build
npm run start
```

---

## Project Structure

```text
techvelia-next/
├── next.config.ts                      # AVIF/WebP image optimization & Cache Components
├── public/assets/                      # Brand marks, 3D hero emblem & bespoke visual assets
└── src/
    ├── data/marketing.ts               # Services, case studies, core values, industries, stats, blogs & FAQs
    ├── app/
    │   ├── layout.tsx                  # Self-hosted next/font + SEO Metadata API + JSON-LD schema
    │   ├── globals.css                 # Tailwind v4 tokens, 3D hero styles & component primitives
    │   ├── sitemap.ts & robots.ts      # Dynamic XML sitemap & crawler rules
    │   ├── page.tsx                    # Homepage
    │   ├── about/page.tsx              # About Techvelia
    │   ├── services/                   # Services overview + 9 dedicated [slug] service pages
    │   ├── industries/page.tsx         # Industry playbooks page
    │   ├── case-studies/page.tsx       # Selected work & case studies page
    │   ├── insights/                   # Blogs index + 4 dedicated [slug] articles
    │   ├── contact/page.tsx            # Contact & audit page
    │   └── api/
    │       ├── contact/route.ts        # Consultation form API endpoint
    │       └── newsletter/route.ts     # Newsletter subscription API endpoint
    └── components/
        ├── Header.tsx                  # Controlled dropdown + drawer navigation
        ├── HeroSection.tsx             # 3D floating emblem hero with interactive pointer tilt
        ├── PageHero.tsx                # Centered inner-page hero component
        ├── AboutSection.tsx            # Studio collage + rotating circular stamp seal
        ├── SolutionsSection.tsx        # Category filter tabs & notched service cards carousel
        ├── PortfolioSection.tsx        # Staggered selected work showcase
        ├── WhyChooseSection.tsx        # 2x2 circular performance & stack showcase
        ├── ValuesIndustriesSection.tsx # 8 Core Principles carousel + industries strip
        ├── ProcessSection.tsx          # Discover, Design, Develop, Grow workflow + KPI counters
        ├── VisionSection.tsx           # Interactive Mission/Vision switcher + founder portrait
        ├── ContactSection.tsx          # Consultation card -> /api/contact
        ├── InsightsSection.tsx         # Latest playbooks grid
        ├── Footer.tsx                  # Pre-footer CTA banner + newsletter -> /api/newsletter
        └── DetailModal.tsx             # Accessible solution detail modal
```

## Website forms in Vercel

Set these server-only variables on the **website** project. Use isolated CRM and Resend settings for Preview verification. Do not prefix credentials with NEXT_PUBLIC.

| Variable | Purpose |
| --- | --- |
| TECHVELIA_CRM_ORIGIN | Origin of the target CRM, for example https://techveliacrm.vercel.app |
| TECHVELIA_WEBSITE_CRM_API_KEY | Credential authorized to create a lead through POST /api/leads. The current CRM uses its shared server API key for this route. |
| RESEND_NOTIFICATION_API_KEY | Resend API key with permission to send from the verified sender domain |
| TECHVELIA_CONTACT_FROM | Verified sender email or display name and email |
| TECHVELIA_CONTACT_TO | Comma-separated internal recipient email addresses |
| RESEND_NEWSLETTER_API_KEY | Resend API key with access to contacts and segments |
| RESEND_NEWSLETTER_SEGMENT_ID | Destination newsletter segment ID |

The contact form stores a lead in Leads & Revenue before acknowledging the submission. If notification delivery fails after the lead saves, check Vercel Runtime Logs for the lead ID and inspect the CRM. The visitor does not need to resubmit. Newsletter signup is confirmed only once Resend accepts the subscription or segment membership. An existing global opt-out is respected.

Before production rollout, verify an isolated submission appears in the CRM and reaches the approved test inbox. Verify a newsletter test address appears in the test segment. Then check the production homepage and several service and insight pages for self-referencing canonical URLs, and confirm the sitemap and robots file use the www domain.
