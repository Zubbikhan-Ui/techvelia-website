export type ServiceCategory = "all" | "web" | "growth" | "brand";

export type ServiceSlug =
  | "website-design-development"
  | "wordpress-elementor"
  | "lms-elearning"
  | "seo-services"
  | "digital-marketing-strategy"
  | "paid-advertising"
  | "branding-creative-design"
  | "social-media-marketing"
  | "content-digital-solutions";

export interface FaqItem {
  q: string;
  a: string;
}

export interface ServiceDetail {
  slug: ServiceSlug;
  category: Exclude<ServiceCategory, "all">;
  categoryLabel: string;
  shortTitle: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  serviceOption: string;
  tagline: string;
  desc: string;
  image: string;
  imageAlt: string;
  iconName:
    | "compass"
    | "globe"
    | "layers"
    | "graduation"
    | "megaphone"
    | "search"
    | "share"
    | "palette"
    | "fileText";
  bullets: string[];
  features: string[];
  idealFor: string[];
  outcomes: { metric: string; label: string }[];
  workflow: { step: string; title: string; desc: string }[];
  faqs: FaqItem[];
}

export interface CaseStudyItem {
  slug: string;
  serviceSlug: ServiceSlug;
  category: string;
  title: string;
  clientType: string;
  image: string;
  imageAlt: string;
  variant: "tall" | "featured" | "default";
  headlineMetric: string;
  metricLabel: string;
  challenge: string;
  strategy: string[];
  impact: string[];
}

export interface CoreValueItem {
  num: string;
  title: string;
  desc: string;
  iconName:
    | "bulb"
    | "checkCircle"
    | "shield"
    | "pen"
    | "users"
    | "box"
    | "zap"
    | "refresh";
}

export interface IndustrySectorDetail {
  label: string;
  iconName:
    | "utensils"
    | "building"
    | "bag"
    | "calendar"
    | "graduation"
    | "book"
    | "briefcase"
    | "office"
    | "zap";
  summary: string;
  webStack: string[];
  growthStack: string[];
  primaryService: ServiceSlug;
}

export interface InsightArticle {
  slug: string;
  categoryBadge: string;
  badge: string;
  author: string;
  topic: string;
  readTime: string;
  title: string;
  desc: string;
  serviceOption: string;
  image: string;
  imageAlt: string;
  takeaways: string[];
  sections: { heading: string; paragraphs: string[] }[];
}

export interface VisionSlide {
  title: string;
  sub: string;
  quote: string;
}

export const SERVICES: Record<ServiceSlug, ServiceDetail> = {
  "website-design-development": {
    slug: "website-design-development",
    category: "web",
    categoryLabel: "Web Development",
    shortTitle: "Website Design & Development",
    title: "Custom Website Design & Full-Stack Web Development",
    seoTitle:
      "Custom Web Development — Next.js, Corporate & E-Commerce Websites | Techvelia",
    seoDescription:
      "Custom responsive web development, Next.js + Tailwind CSS websites, conversion landing pages, and e-commerce storefronts targeting 95+ Lighthouse Performance and optimized for Core Web Vitals.",
    serviceOption: "Website Design & Development",
    tagline:
      "Custom-engineered websites built for speed, responsiveness, search clarity, and conversions.",
    desc: "Modern, responsive corporate websites, custom Next.js web applications, lead-generation landing pages, and e-commerce storefronts engineered cleanly from the ground up — zero template bloat.",
    image: "/assets/svc_web_design.jpg",
    imageAlt: "Techvelia Custom Website Design and Web Development",
    iconName: "globe",
    bullets: [
      "Custom Next.js, React & responsive web builds",
      "Corporate, service & e-commerce storefronts",
      "Targeting 95+ Lighthouse & Core Web Vitals ready",
      "Clean semantic HTML, schema & ongoing care",
    ],
    features: [
      "Custom UI/UX architecture & responsive frontend engineering",
      "Next.js App Router + Tailwind CSS high-speed websites",
      "Corporate & B2B multi-page web development",
      "High-converting product & campaign landing pages",
      "E-commerce storefronts & smooth checkout UX",
      "Full website redesigns & legacy code modernization",
      "Core Web Vitals (LCP, CLS, INP) optimization",
      "AVIF/WebP image pipelines & self-hosted web fonts",
      "SEO-friendly heading hierarchy, sitemaps & JSON-LD schema",
      "Built-in API routes, form integrations & ongoing maintenance",
    ],
    idealFor: [
      "Businesses replacing slow, outdated templates with clean digital engineering",
      "Brands running SEO or paid ads that need fast mobile speed and conversion UX",
      "Companies scaling from a one-page brochure to a full multi-page platform",
      "E-commerce & service businesses wanting smooth responsiveness on mobile",
    ],
    outcomes: [
      { metric: "95+", label: "Lighthouse Performance Target" },
      { metric: "CWV", label: "Optimized for LCP, INP & CLS" },
      { metric: "SEO", label: "Semantic Code & Schema Built In" },
    ],
    workflow: [
      {
        step: "01",
        title: "Information Architecture & UX Blueprint",
        desc: "Map page hierarchy, user journeys, conversion copy, and mobile wireframes tailored to your buyers.",
      },
      {
        step: "02",
        title: "Clean Frontend & Full-Stack Build",
        desc: "Engineer modular components in Next.js or custom web stacks with optimized media, forms, and APIs.",
      },
      {
        step: "03",
        title: "Speed QA, SEO Setup & Launch",
        desc: "Verify cross-device responsiveness, Core Web Vitals, GA4 tracking, and deploy cleanly to edge CDN.",
      },
    ],
    faqs: [
      {
        q: "Do you build custom websites in Next.js as well as WordPress?",
        a: "Yes. We build ultra-fast custom websites in Next.js + Tailwind CSS + TypeScript for peak speed and scalability, and custom WordPress/Elementor builds when your team prefers visual drag-and-drop editing.",
      },
      {
        q: "Are your websites mobile-responsive and SEO-ready from day one?",
        a: "Every website is engineered mobile-first with clean H1–H3 structure, AVIF/WebP image optimization, JSON-LD schema markup, XML sitemaps, and strict Core Web Vitals checks.",
      },
    ],
  },

  "wordpress-elementor": {
    slug: "wordpress-elementor",
    category: "web",
    categoryLabel: "Web Development",
    shortTitle: "WordPress & Elementor",
    title: "Custom WordPress & Elementor Pro Development",
    seoTitle:
      "WordPress & Elementor Web Development Agency — Fast, Editable Websites",
    seoDescription:
      "Bespoke WordPress and Elementor Pro web development built with lean architecture, fast Core Web Vitals loading, WooCommerce support, and effortless content management.",
    serviceOption: "WordPress & Elementor",
    tagline:
      "Agency-grade custom WordPress design with clean code and effortless visual control.",
    desc: "Custom-engineered WordPress and Elementor Pro websites built without bloated multipurpose themes — giving your team full visual control alongside fast page loads and clean SEO.",
    image: "/assets/svc_wordpress_studio.jpg",
    imageAlt: "Techvelia WordPress and Elementor Web Development",
    iconName: "layers",
    bullets: [
      "Bespoke WordPress & Elementor Pro builds",
      "Reusable global sections & landing templates",
      "Speed tuning, caching & clean plugin stack",
      "WooCommerce, SEO schema & security care",
    ],
    features: [
      "Custom WordPress website architecture",
      "Pixel-accurate Elementor Pro global design kits",
      "Reusable responsive landing page templates",
      "Custom post types & dynamic ACF integrations",
      "WooCommerce online store development",
      "Core Web Vitals speed & database optimization",
      "RankMath / Yoast SEO & structured schema setup",
      "Lead form, WhatsApp & CRM webhook integrations",
      "Hardened WordPress security & automated backups",
      "Team training & ongoing WordPress maintenance",
    ],
    idealFor: [
      "Marketing teams publishing landing pages and blog articles weekly",
      "Businesses fixing slow, plugin-heavy WordPress sites",
      "Service firms & WooCommerce stores needing easy visual editing",
      "Brands migrating outdated themes to modern, fast Elementor builds",
    ],
    outcomes: [
      { metric: "100%", label: "Self-Editable Visual Layouts" },
      { metric: "Lean", label: "Zero Bloated Theme Overhead" },
      { metric: "SEO", label: "Ready for Content & WooCommerce" },
    ],
    workflow: [
      {
        step: "01",
        title: "Design System & Global Kits",
        desc: "Configure Elementor global colors, typography scales, headers, footers, and reusable component blocks.",
      },
      {
        step: "02",
        title: "Custom Build & Integrations",
        desc: "Develop responsive pages, custom post types, WooCommerce flows, and CRM/WhatsApp lead hooks.",
      },
      {
        step: "03",
        title: "Caching, Speed & Handover",
        desc: "Tune WebP assets, page caching, SEO metadata, security rules, and train your team to edit safely.",
      },
    ],
    faqs: [
      {
        q: "Can you optimize and speed up our existing slow WordPress website?",
        a: "Yes. We remove heavy plugin conflicts, clean up DOM bloat, configure WebP image delivery and object/page caching, and tune Core Web Vitals without breaking your design.",
      },
      {
        q: "Will our team be able to create new pages without a developer?",
        a: "Absolutely. We build modular global Elementor section kits so your team can duplicate, edit, and launch new campaign pages in minutes.",
      },
    ],
  },

  "lms-elearning": {
    slug: "lms-elearning",
    category: "web",
    categoryLabel: "Web Portals & LMS",
    shortTitle: "LMS & E-Learning",
    title: "LMS & E-Learning Web Portal Development",
    seoTitle:
      "LMS & E-Learning Web Development — Custom Online Course & Academy Portals",
    seoDescription:
      "Custom Learning Management System (LMS) web development, online course portals, student registration flows, interactive quizzes, certificates, and instructor dashboards.",
    serviceOption: "LMS & E-Learning",
    tagline:
      "Engineer your branded digital academy with seamless enrollment and student portals.",
    desc: "Custom-developed Learning Management Systems and e-learning web portals empowering academies, schools, and training centers to deliver courses, assessments, and certificates on their own domain.",
    image: "/assets/techvelia_lms_platform.jpg",
    imageAlt: "Techvelia LMS and E-Learning Web Portal",
    iconName: "graduation",
    bullets: [
      "Custom LMS web apps & WordPress LMS portals",
      "Self-service student registration & dashboards",
      "Quizzes, assignments & automated certificates",
      "Instructor controls & payment integrations",
    ],
    features: [
      "Custom LMS & e-learning web portal development",
      "Course catalog & academy website engineering",
      "Self-service student registration & login portals",
      "Structured video lessons, modules & drip schedules",
      "Interactive online quizzes & graded assessments",
      "Automated PDF completion certificates",
      "Real-time student progress & cohort tracking",
      "Dedicated instructor & admin dashboards",
      "Local & international payment gateway checkout",
      "High-converting course landing pages",
    ],
    idealFor: [
      "Training institutes, coaching centers & skill academies",
      "Schools, colleges & educational organizations",
      "Educators and course creators launching branded portals",
      "Companies building internal onboarding & training web apps",
    ],
    outcomes: [
      { metric: "24/7", label: "Automated Student Enrollment" },
      { metric: "100%", label: "Branded Under Your Own Domain" },
      { metric: "Full", label: "Quiz, Progress & Certificate Flow" },
    ],
    workflow: [
      {
        step: "01",
        title: "Portal & Curriculum Architecture",
        desc: "Structure user roles, course modules, cohort access rules, payment tiers, and assessment logic.",
      },
      {
        step: "02",
        title: "LMS Development & Checkout Setup",
        desc: "Build student and instructor dashboards, video lesson delivery, quizzes, and automated enrollments.",
      },
      {
        step: "03",
        title: "QA Testing & Academy Launch",
        desc: "Test mobile learning UX, checkout flows, and email triggers, then launch with instructor onboarding.",
      },
    ],
    faqs: [
      {
        q: "Can students register, pay online, and access lessons automatically?",
        a: "Yes. We engineer automated enrollment and payment workflows so students unlock courses immediately after checkout, complete quizzes, and download certificates seamlessly.",
      },
      {
        q: "Do you build custom LMS portals as well as LearnDash/TutorLMS?",
        a: "Yes — we build lean WordPress LMS portals (LearnDash / TutorLMS) for quick launches as well as fully custom Next.js/React learning web applications.",
      },
    ],
  },

  "seo-services": {
    slug: "seo-services",
    category: "growth",
    categoryLabel: "Technical SEO & Growth",
    shortTitle: "Technical & Local SEO",
    title: "Technical SEO, On-Page Architecture & Local Search",
    seoTitle:
      "Technical SEO & Web Optimization Agency — Rankings, Schema & Local SEO",
    seoDescription:
      "Compound organic traffic with Technical SEO engineering, Core Web Vitals optimization, keyword-mapped landing pages, JSON-LD schema markup, and Google Business Profile SEO.",
    serviceOption: "Search Engine Optimization (SEO)",
    tagline:
      "Search-engineered website architecture that wins Google rankings and organic leads.",
    desc: "Code-level Technical SEO, Core Web Vitals speed engineering, keyword-mapped service pages, JSON-LD structured schema, and Local SEO built to turn your website into a compounding lead source.",
    image: "/assets/svc_seo_growth.jpg",
    imageAlt: "Techvelia Technical SEO and Web Search Optimization",
    iconName: "search",
    bullets: [
      "Technical SEO, indexing & Core Web Vitals",
      "Keyword-mapped service page architecture",
      "JSON-LD schema markup for rich snippets",
      "Local SEO & Google Business Profile ranking",
    ],
    features: [
      "Code-level technical SEO & crawlability audits",
      "Core Web Vitals & mobile page speed engineering",
      "Commercial keyword & competitor gap mapping",
      "On-page heading, meta & internal link structure",
      "JSON-LD structured schema (Service, FAQ, Article)",
      "Local SEO & Google Business Profile optimization",
      "SEO-focused service & location landing pages",
      "Canonical, redirect & sitemap.xml hygiene",
      "AI search & answer-engine structural clarity",
      "Monthly ranking, Search Console & lead reports",
    ],
    idealFor: [
      "Websites with poor Google visibility due to slow code or weak structure",
      "Local clinics, restaurants, agencies & service brands targeting Google Maps",
      "Businesses migrating or rebuilding a website without losing search equity",
      "Companies reducing long-term reliance on paid ads alone",
    ],
    outcomes: [
      { metric: "3-Pillar", label: "Technical + On-Page + Local SEO" },
      { metric: "Schema", label: "Rich Results & AI Search Clarity" },
      { metric: "Durable", label: "Compounding Organic Lead Pipeline" },
    ],
    workflow: [
      {
        step: "01",
        title: "Technical & Crawl Audit",
        desc: "Diagnose indexing gaps, slow scripts, broken links, and map high-intent keywords to dedicated URLs.",
      },
      {
        step: "02",
        title: "On-Page, Speed & Schema Fixes",
        desc: "Upgrade HTML structure, Core Web Vitals, internal linking, JSON-LD schema, and Google Business Profile.",
      },
      {
        step: "03",
        title: "Authority Pages & Ongoing Growth",
        desc: "Expand search-targeted service pages and guides while tracking ranking climbs and organic conversions.",
      },
    ],
    faqs: [
      {
        q: "Why does web development quality matter so much for SEO?",
        a: "Google ranks fast, cleanly structured websites higher. Core Web Vitals speed, clean semantic HTML, mobile responsiveness, and valid JSON-LD schema directly affect crawlability and conversions.",
      },
      {
        q: "Do you handle Google Business Profile and Local SEO?",
        a: "Yes. We optimize your Google Business Profile, local service landing pages, and LocalBusiness schema to help capture high-intent local searches.",
      },
    ],
  },

  "digital-marketing-strategy": {
    slug: "digital-marketing-strategy",
    category: "growth",
    categoryLabel: "Web Strategy & CRO",
    shortTitle: "Web & Funnel Strategy",
    title: "Web Strategy, Conversion Optimization (CRO) & Growth Roadmaps",
    seoTitle:
      "Web Strategy & Conversion Rate Optimization (CRO) — Digital Growth Audits",
    seoDescription:
      "Full-funnel web strategy, UX conversion rate optimization, analytics attribution, and digital roadmaps that turn website traffic into qualified leads and sales.",
    serviceOption: "Digital Marketing Strategy",
    tagline:
      "Align your website UX, messaging, analytics, and traffic channels into one growth system.",
    desc: "Comprehensive website conversion audits, UX funnel architecture, competitor intelligence, and GA4 attribution planning designed to maximize leads from every visitor reaching your site.",
    image: "/assets/svc_marketing_strategy.jpg",
    imageAlt: "Techvelia Web Conversion Strategy and Funnel Planning",
    iconName: "compass",
    bullets: [
      "Website UX, speed & conversion funnel audits",
      "Buyer journey & landing page wireframing",
      "GA4, Tag Manager & conversion API tracking",
      "90-day web & traffic execution roadmaps",
    ],
    features: [
      "Full website UX, speed & conversion audit",
      "Funnel architecture & offer positioning",
      "Competitor web & search intelligence",
      "Conversion rate optimization (CRO) testing plan",
      "Landing page wireframe & hierarchy design",
      "GA4, Google Tag Manager & Meta CAPI setup",
      "Lead capture & CRM form flow design",
      "Channel allocation across SEO, Search & Social",
      "90-day phased implementation roadmap",
      "Executive KPI & attribution reviews",
    ],
    idealFor: [
      "Websites getting traffic that isn't converting into booked calls or sales",
      "Businesses planning a major website rebuild or digital launch",
      "Teams replacing guesswork with clean GA4 and conversion tracking",
      "Founders aligning web development with SEO and paid media",
    ],
    outcomes: [
      { metric: "90-Day", label: "Clear Web & Growth Execution Plan" },
      { metric: "100%", label: "Verified Funnel & Form Tracking" },
      { metric: "Higher", label: "Visitor-to-Lead Conversion Rate" },
    ],
    workflow: [
      {
        step: "01",
        title: "Website & Funnel Diagnostics",
        desc: "Audit page load speed, mobile UX drop-offs, form friction, and competitor positioning.",
      },
      {
        step: "02",
        title: "Conversion Architecture Blueprint",
        desc: "Redesign page flows, calls-to-action, tracking events, and traffic channel alignment.",
      },
      {
        step: "03",
        title: "Build, Test & Iterate",
        desc: "Roll out high-impact UX updates and track real conversion lifts through clean analytics.",
      },
    ],
    faqs: [
      {
        q: "How does Conversion Rate Optimization (CRO) help without increasing ad spend?",
        a: "If your website converts 4% of visitors instead of 1.5%, you more than double your leads from the exact same SEO and ad traffic — lowering acquisition cost immediately.",
      },
      {
        q: "Can Techvelia implement the website and tracking changes recommended in the audit?",
        a: "Yes — our web developers, UI designers, and analytics specialists execute every recommendation directly.",
      },
    ],
  },

  "paid-advertising": {
    slug: "paid-advertising",
    category: "growth",
    categoryLabel: "Traffic & Landing Funnels",
    shortTitle: "Paid Ads & Landing Funnels",
    title: "Paid Advertising Paired With Custom Landing Pages",
    seoTitle:
      "Paid Advertising & Conversion Landing Pages — Meta, Google, YouTube & TikTok",
    seoDescription:
      "Drive qualified traffic from Meta, Google Search, YouTube, and TikTok directly to custom-built, fast-loading landing pages engineered for higher ROAS and lower CPL.",
    serviceOption: "Paid Advertising & PPC",
    tagline:
      "High-intent traffic backed by fast, message-matched landing pages that convert.",
    desc: "ROI-focused Google Search, Meta, YouTube, and TikTok ad campaigns paired with custom-built, high-speed landing pages and verified conversion tracking so clicks turn into real revenue.",
    image: "/assets/techvelia_web_analytics.jpg",
    imageAlt: "Techvelia Paid Ads and Landing Page Analytics",
    iconName: "megaphone",
    bullets: [
      "Custom campaign landing pages built for speed",
      "Google Search, Display & YouTube PPC",
      "Meta (Facebook & Instagram) & TikTok Ads",
      "Server-side Pixel, CAPI & GA4 attribution",
    ],
    features: [
      "Dedicated high-speed campaign landing pages",
      "Ad-to-landing-page headline & offer alignment",
      "Google Search & High-Intent PPC management",
      "Meta, Facebook & Instagram conversion campaigns",
      "YouTube & TikTok Ads with retargeting funnels",
      "Server-side Pixel, CAPI & GA4 event setup",
      "Conversion-led creative & copy testing",
      "Daily cost-per-lead & ROAS optimization",
      "Warm visitor & cart-abandonment retargeting",
      "Transparent weekly performance dashboards",
    ],
    idealFor: [
      "Businesses sending paid clicks to slow homepages with low conversions",
      "E-commerce & service brands scaling profitable Meta and Google ROAS",
      "Web launches needing immediate high-intent traffic from day one",
      "Teams wanting ad creatives, landing pages, and tracking under one roof",
    ],
    outcomes: [
      { metric: "Matched", label: "Ad Hook to Landing Page UX" },
      { metric: "4+", label: "Core Ad Platforms Integrated" },
      { metric: "Tracked", label: "Verified Lead & Sales Attribution" },
    ],
    workflow: [
      {
        step: "01",
        title: "Landing Page & Tracking Setup",
        desc: "Build or refine fast campaign landing pages and verify Pixel, CAPI, and GA4 conversion events.",
      },
      {
        step: "02",
        title: "Segmented Campaign Launch",
        desc: "Launch high-intent Search and scroll-stopping Meta/TikTok ad angles tailored to your offer.",
      },
      {
        step: "03",
        title: "Creative & Funnel Scaling",
        desc: "Test landing page variants and ad creatives weekly to lower cost per lead and scale ROI.",
      },
    ],
    faqs: [
      {
        q: "Why do you pair Paid Ads with custom landing pages?",
        a: "Sending ad traffic to a slow, generic homepage wastes budget. A fast, focused landing page tailored to the exact ad promise consistently lowers cost per lead and boosts Quality Score.",
      },
      {
        q: "Do you set up conversion tracking on our website too?",
        a: "Yes. Our web team configures GA4, Google Tag Manager, Meta Pixel, and Conversion API events directly on your site.",
      },
    ],
  },

  "branding-creative-design": {
    slug: "branding-creative-design",
    category: "brand",
    categoryLabel: "UI Design & Brand Identity",
    shortTitle: "UI/UX & Brand Identity",
    title: "Brand Identity, Web UI Systems & Creative Design",
    seoTitle:
      "Web UI/UX & Brand Identity Design Agency — Design Systems, Logos & Visuals",
    seoDescription:
      "Cohesive digital brand identities, Figma web UI design systems, logos, brand guidelines, website graphics, and campaign creatives built for modern web products.",
    serviceOption: "Branding & Creative Design",
    tagline:
      "Design systems and visual identities engineered to look unmistakable on every screen.",
    desc: "Custom logo marks, digital-first brand guidelines, web UI component systems, and high-craft visual assets crafted so your website, product, and campaigns look market-leading.",
    image: "/assets/techvelia_marketing_growth.jpg",
    imageAlt: "Techvelia Brand Identity and Web UI Design System",
    iconName: "palette",
    bullets: [
      "Digital-first brand identity & logo systems",
      "Web UI design systems & component kits",
      "Typography, color tokens & brand books",
      "Website graphics, pitch decks & ad creatives",
    ],
    features: [
      "Custom logo design & responsive SVG brand marks",
      "Digital-first color tokens & typography systems",
      "Web UI/UX design systems & Figma prototypes",
      "Comprehensive corporate brand guidelines",
      "Custom website hero visuals & UI illustrations",
      "Social media & ad campaign creative templates",
      "Sales pitch decks & company profile layouts",
      "Corporate stationery & brand collateral",
      "Favicon, dark/light logo variants & web kits",
      "Brand refresh packages ahead of website launches",
    ],
    idealFor: [
      "Companies launching a new custom website needing a sharper identity",
      "Growing brands unifying web UI, social profiles, and print assets",
      "SaaS & service founders wanting custom visual systems over stock clichés",
      "Businesses upgrading outdated logos before scaling online",
    ],
    outcomes: [
      { metric: "Web-Ready", label: "SVG, Dark/Light Logos & UI Kits" },
      { metric: "Unified", label: "Consistent Across Web, Social & Print" },
      { metric: "Custom", label: "Memorable Market Differentiation" },
    ],
    workflow: [
      {
        step: "01",
        title: "Brand & UI Direction",
        desc: "Define visual positioning, typography pairing, color tokens, and layout personality for web and social.",
      },
      {
        step: "02",
        title: "Identity & UI Kit Crafting",
        desc: "Design crisp SVG logos, dark/light assets, Figma web components, and real-world brand mockups.",
      },
      {
        step: "03",
        title: "Developer-Ready Asset Handover",
        desc: "Deliver clean brand guidelines, design tokens, and production files ready for web deployment.",
      },
    ],
    faqs: [
      {
        q: "Do you design UI systems ready for Next.js or WordPress development?",
        a: "Yes. Because our designers and web developers sit on the same team, every color token, spacing rule, and SVG asset is built for clean, fast web implementation.",
      },
      {
        q: "What formats do we receive for our logo and brand identity?",
        a: "You receive scalable SVG vectors, transparent PNGs for dark and light backgrounds, web favicons, typography specs, and a practical brand usage guide.",
      },
    ],
  },

  "social-media-marketing": {
    slug: "social-media-marketing",
    category: "brand",
    categoryLabel: "Brand & Social",
    shortTitle: "Social Media Marketing",
    title: "Social Media Marketing & Web Traffic Synergy",
    seoTitle:
      "Social Media Marketing Agency — Content Calendars, Creatives & Brand Growth",
    seoDescription:
      "Consistent social media management, monthly content calendars, scroll-stopping post and reel creatives, and campaigns driving engaged traffic back to your website.",
    serviceOption: "Social Media Marketing",
    tagline:
      "Cohesive social presence that builds buyer trust and drives traffic to your site.",
    desc: "Strategic social media calendars, high-craft post and reel creatives, and multi-platform page management that strengthen brand authority and funnel engaged prospects to your website.",
    image: "/assets/svc_social_media.jpg",
    imageAlt: "Techvelia Social Media Marketing and Content Creation",
    iconName: "share",
    bullets: [
      "Platform strategy & 30-day content calendars",
      "Facebook, Instagram, LinkedIn & TikTok",
      "On-brand carousels, reels & promo creatives",
      "Social-to-website traffic & engagement campaigns",
    ],
    features: [
      "Social media strategy aligned with website offers",
      "Structured 30-day content calendars",
      "Facebook & Instagram page management",
      "LinkedIn B2B brand & leadership positioning",
      "Custom post, carousel & story creative design",
      "Short-form reel concepts & promo visuals",
      "Conversion-focused caption copywriting",
      "Profile bio, link-in-bio & landing alignment",
      "Product launch & seasonal awareness campaigns",
      "Monthly reach, click & engagement insights",
    ],
    idealFor: [
      "Brands whose social feeds don't match the quality of their website",
      "Hospitality, retail & service companies building daily local trust",
      "B2B firms establishing credibility on LinkedIn and Meta",
      "Busy teams wanting planned calendars and crisp creative execution",
    ],
    outcomes: [
      { metric: "30-Day", label: "Approved Content Planned Ahead" },
      { metric: "On-Brand", label: "Matches Your Website Design System" },
      { metric: "Traffic", label: "Drives Warm Visits to Your Pages" },
    ],
    workflow: [
      {
        step: "01",
        title: "Content Pillars & Grid Alignment",
        desc: "Align social visual templates with your website aesthetic and define high-trust content themes.",
      },
      {
        step: "02",
        title: "Creative Production & Calendar Review",
        desc: "Design monthly posts, carousels, captions, and campaign visuals for streamlined client approval.",
      },
      {
        step: "03",
        title: "Consistent Publishing & Optimization",
        desc: "Publish on schedule, monitor website click-throughs and engagement, and refine top formats.",
      },
    ],
    faqs: [
      {
        q: "Do we review and approve posts before publishing?",
        a: "Yes. We share the full monthly content calendar, graphics, and captions ahead of time for quick approval.",
      },
      {
        q: "How do social media and our website work together?",
        a: "Social media builds familiarity and proof, while structured links, UTMs, and dedicated landing pages convert that attention into website inquiries.",
      },
    ],
  },

  "content-digital-solutions": {
    slug: "content-digital-solutions",
    category: "brand",
    categoryLabel: "Content & Web Care",
    shortTitle: "Web Copy, Content & Support",
    title: "Website Copywriting, SEO Content & Ongoing Web Maintenance",
    seoTitle:
      "Website Copywriting, SEO Content & Web Maintenance — Ongoing Digital Care",
    seoDescription:
      "Conversion-focused website copywriting, SEO articles, landing page messaging, analytics dashboards, and reliable ongoing website maintenance & support.",
    serviceOption: "Content & Digital Solutions",
    tagline:
      "Persuasive web copy, search content, and dependable maintenance under one retainer.",
    desc: "Clear website and landing page copywriting, SEO-researched blog articles, marketing analytics reporting, and ongoing website updates, security, and speed care.",
    image: "/assets/svc_content_copy.jpg",
    imageAlt: "Techvelia Website Copywriting and Ongoing Web Support",
    iconName: "fileText",
    bullets: [
      "Conversion website & landing page copywriting",
      "SEO blog articles, playbooks & web updates",
      "Core Web Vitals, uptime & security care",
      "GA4 & Search Console performance reporting",
    ],
    features: [
      "Website & landing page conversion copywriting",
      "Clear value propositions & headline messaging",
      "SEO-researched blog articles & service guides",
      "Ongoing website updates, edits & new sections",
      "Speed monitoring, backups & security patching",
      "Ad copy & email newsletter writing",
      "GA4 & Google Search Console analytics reporting",
      "Broken-link, metadata & redirect maintenance",
      "Monthly conversion & organic traffic reviews",
      "Dedicated web & growth support retainer",
    ],
    idealFor: [
      "Businesses with solid websites held back by unclear or thin copy",
      "Teams wanting fresh SEO articles and new landing pages published monthly",
      "Organizations needing dependable ongoing website maintenance and backups",
      "Founders who want clean monthly analytics instead of raw spreadsheets",
    ],
    outcomes: [
      { metric: "Clear", label: "Conversion-Focused Web Messaging" },
      { metric: "Fresh", label: "SEO Articles That Compound Rankings" },
      { metric: "99.9%", label: "Dependable Web Care & Updates" },
    ],
    workflow: [
      {
        step: "01",
        title: "Messaging, Copy & Site Audit",
        desc: "Review your current pages, buyer objections, target search keywords, and technical site health.",
      },
      {
        step: "02",
        title: "Copywriting & Page Refreshes",
        desc: "Sharpen headlines, publish SEO articles, and deploy clean web updates without disrupting uptime.",
      },
      {
        step: "03",
        title: "Continuous Care & Reporting",
        desc: "Keep speed, backups, and SEO hygiene tight while tracking leads and organic growth monthly.",
      },
    ],
    faqs: [
      {
        q: "Can you rewrite our website copy before or during a redesign?",
        a: "Yes. Great web design starts with clear copy — we write structured headlines, service explanations, FAQs, and CTAs tailored to how your customers decide.",
      },
      {
        q: "Does your support retainer cover both website maintenance and SEO content?",
        a: "Yes. Our monthly retainers combine technical website care (updates, backups, speed checks) with fresh SEO content and landing page improvements.",
      },
    ],
  },
};

export const ALL_SERVICE_SLUGS: ServiceSlug[] = Object.keys(
  SERVICES
) as ServiceSlug[];

export const ALL_SERVICES: ServiceDetail[] = ALL_SERVICE_SLUGS.map(
  (slug) => SERVICES[slug]
);

export const FEATURED_HOME_SERVICES: ServiceDetail[] = [
  SERVICES["website-design-development"],
  SERVICES["wordpress-elementor"],
  SERVICES["lms-elearning"],
  SERVICES["seo-services"],
  SERVICES["digital-marketing-strategy"],
  SERVICES["paid-advertising"],
  SERVICES["branding-creative-design"],
  SERVICES["social-media-marketing"],
  SERVICES["content-digital-solutions"],
];

export const MARKETING_STATS = [
  { target: 95, suffix: "+", label: "Lighthouse Performance Target" },
  { target: 9, suffix: "", label: "Digital & Growth Solutions" },
  { target: 11, suffix: "+", label: "Industries Built & Scaled" },
  { target: 100, suffix: "%", label: "Responsive Architecture" },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "high-speed-corporate-web-seo-rebuild",
    serviceSlug: "website-design-development",
    category: "Web Development & SEO",
    title: "Next.js Multi-Page Website & Technical SEO Architecture",
    clientType: "B2B Brands & Growth-Focused Companies",
    image: "/assets/case_web_seo.jpg",
    imageAlt: "High-Speed Corporate Website Design and SEO",
    variant: "featured",
    headlineMetric: "Lighthouse 95+",
    metricLabel: "Target Architecture · App Router",
    challenge:
      "Single-page brochure sites or bloated legacy themes fail to rank for commercial service keywords and lose mobile visitors during slow 4–5 second page loads.",
    strategy: [
      "Engineer dedicated keyword-mapped service pages with clean semantic H1–H3 hierarchy",
      "Implement AVIF/WebP image pipelines, self-hosted fonts, XML sitemaps & FAQ JSON-LD schema",
      "Connect built-in API form routes with instant validation and clean mobile UX",
    ],
    impact: [
      "Engineered for static edge delivery targeting 95+ Lighthouse Performance",
      "Structured to capture commercial Google search demand across dedicated service pages",
      "Reduces layout shift and removes friction from mobile inquiry flows",
    ],
  },
  {
    slug: "wordpress-elementor-conversion-redesign",
    serviceSlug: "wordpress-elementor",
    category: "WordPress & Elementor",
    title: "Lean WordPress & Elementor Pro Redesign for Rapid Publishing",
    clientType: "Growing SMBs & Marketing Teams",
    image: "/assets/case_wordpress_redesign.jpg",
    imageAlt: "WordPress and Elementor Design System",
    variant: "tall",
    headlineMetric: "100%",
    metricLabel: "Editable Visual Design System",
    challenge:
      "Over-plugged WordPress themes become slow, fragile, and difficult for marketing teams to update without breaking mobile responsiveness.",
    strategy: [
      "Build clean Elementor Pro global design kits, reusable section templates & lean plugins",
      "Configure WebP compression, page caching, and RankMath/Yoast structured schema",
      "Integrate lead capture forms directly with CRM webhooks, email & WhatsApp alerts",
    ],
    impact: [
      "Teams launch new campaign landing pages in minutes instead of waiting weeks",
      "Significantly leaner DOM footprint built for speed, responsiveness, and Core Web Vitals",
      "Consistent typography, spacing, and responsiveness across every post and page",
    ],
  },
  {
    slug: "academy-lms-enrollment-funnel",
    serviceSlug: "lms-elearning",
    category: "LMS & Web Portals",
    title: "Branded Academy LMS Web Portal & Student Enrollment Flow",
    clientType: "Training Institutes & Coaching Academies",
    image: "/assets/case_academy_lms.jpg",
    imageAlt: "Interactive Academy LMS and Course Portal",
    variant: "tall",
    headlineMetric: "24/7",
    metricLabel: "Self-Service Course Portal",
    challenge:
      "Training academies relying on manual WhatsApp registrations and third-party spreadsheets lose prospective students and struggle to scale online cohorts.",
    strategy: [
      "Develop a branded LMS portal with self-service student registration, lessons, quizzes & certificates",
      "Build persuasive course landing pages focused on curriculum outcomes and trust proof",
      "Connect online checkout and cohort enrollment forms directly to student portal access",
    ],
    impact: [
      "Automates student onboarding, progress tracking, and certificate issuance",
      "Positions the institute as a credible, modern academy under its own domain",
      "Turns course visitors directly into tracked inquiries and paid enrollments",
    ],
  },
  {
    slug: "paid-ads-landing-page-roas-engine",
    serviceSlug: "paid-advertising",
    category: "Landing Pages & Ads",
    title: "Custom CRO Landing Pages + Full-Funnel Meta & Google Ads",
    clientType: "E-Commerce & High-Ticket Services",
    image: "/assets/case_paid_ads_cro.jpg",
    imageAlt: "Custom Conversion Landing Pages and Paid Ads Analytics",
    variant: "default",
    headlineMetric: "Full-Funnel",
    metricLabel: "Post-Click CRO + Tracking",
    challenge:
      "Businesses often send paid Meta and Google clicks to generic, slow homepages with zero conversion tracking — inflating cost per lead and stalling ROAS.",
    strategy: [
      "Engineer campaign-specific landing pages built for speed and responsiveness on mobile",
      "Deploy Meta CAPI + GA4 + Google Ads conversion tracking tied to real leads & orders",
      "Align high-intent Google Search and Meta/TikTok creatives directly to page headlines",
    ],
    impact: [
      "Eliminates post-click drop-off between ad promise and landing page headline",
      "Feeds clean conversion signals back into Meta & Google bidding algorithms",
      "Creates predictable weekly landing page and creative testing discipline",
    ],
  },
  {
    slug: "brand-identity-social-growth-system",
    serviceSlug: "branding-creative-design",
    category: "Web UI & Brand Identity",
    title: "Digital Brand Identity System, Web UI Kit & Social Grid",
    clientType: "Hospitality, Retail & Modern Brands",
    image: "/assets/case_brand_social.jpg",
    imageAlt: "Brand Identity and Web UI Design Studio",
    variant: "tall",
    headlineMetric: "Web-Ready",
    metricLabel: "SVG Marks, UI Tokens & Social Kit",
    challenge:
      "Inconsistent visuals and outdated logos undermine credibility when prospects visit a company website or check social profiles before buying.",
    strategy: [
      "Craft scalable SVG logo suites, color & typography tokens, and Figma web UI components",
      "Build cohesive 30-day social templates aligned seamlessly with the website aesthetic",
      "Deliver dark/light brand marks, favicons, and campaign creative kits ready for launch",
    ],
    impact: [
      "Instantly elevates perceived brand quality across web, mobile, and social touchpoints",
      "Gives web developers and marketers one unified, reusable visual system",
      "Builds stronger visitor trust and higher conversion rates on landing pages",
    ],
  },
  {
    slug: "local-seo-google-maps-lead-engine",
    serviceSlug: "seo-services",
    category: "Technical & Local SEO",
    title: "Service Silo Web Pages, Local SEO & Google Maps Visibility",
    clientType: "Clinics, Restaurants, Hotels & Local Services",
    image: "/assets/case_local_seo.jpg",
    imageAlt: "Local SEO and Google Search Performance",
    variant: "default",
    headlineMetric: "Top-Intent",
    metricLabel: "Technical + Local Schema SEO",
    challenge:
      "High-intent local buyers search Google and Maps every day, yet businesses without dedicated service pages or LocalBusiness schema lose calls to competitors.",
    strategy: [
      "Build fast, search-targeted service pages with LocalBusiness & FAQ structured schema",
      "Optimize Google Business Profile categories, services, visuals, and website links",
      "Fix technical indexing, canonicals, sitemaps, and Core Web Vitals fundamentals",
    ],
    impact: [
      "Drives consistent organic calls, direction requests, and website form inquiries",
      "Strengthens visibility across both classic Google SERPs and AI answer summaries",
      "Builds durable search equity directly inside your website architecture",
    ],
  },
];

export const CORE_VALUES: CoreValueItem[] = [
  {
    num: "01",
    title: "Clean Code Craft",
    desc: "We write maintainable, semantic HTML, TypeScript, and CSS with zero bloated templates or fragile shortcuts.",
    iconName: "box",
  },
  {
    num: "02",
    title: "Speed & Responsiveness",
    desc: "Optimized for Core Web Vitals (LCP, INP, CLS) with AVIF/WebP imagery and self-hosted fonts across every device.",
    iconName: "zap",
  },
  {
    num: "03",
    title: "Conversion-First UX",
    desc: "Every layout, headline, and button is structured around clear user journeys that turn visitors into inquiries.",
    iconName: "checkCircle",
  },
  {
    num: "04",
    title: "SEO From Day One",
    desc: "Keyword-mapped URLs, clean H1–H3 hierarchy, sitemaps, and JSON-LD schema are engineered right into the build.",
    iconName: "bulb",
  },
  {
    num: "05",
    title: "Creative Precision",
    desc: "Bespoke UI design systems and brand identities that make your business look unmistakably credible online.",
    iconName: "pen",
  },
  {
    num: "06",
    title: "Dependable Reliability",
    desc: "Thorough desktop and mobile QA, hardened security, and clean deployments you can trust in production.",
    iconName: "shield",
  },
  {
    num: "07",
    title: "Client-Centric Strategy",
    desc: "Whether you need Next.js, WordPress, or an LMS portal, we pick the stack that fits your team and goals.",
    iconName: "users",
  },
  {
    num: "08",
    title: "Continuous Growth",
    desc: "Post-launch analytics, CRO refinements, and ongoing maintenance so your website keeps outperforming competitors.",
    iconName: "refresh",
  },
];

export const INDUSTRY_SECTORS: IndustrySectorDetail[] = [
  {
    label: "E-Commerce & Retail Brands",
    iconName: "bag",
    summary:
      "Fast, mobile-first storefronts and high-converting product landing pages engineered to maximize checkout completion and ROAS.",
    webStack: [
      "Custom Storefronts & WooCommerce",
      "High-Speed Product Landing Pages",
      "Pixel, CAPI & Checkout Analytics",
    ],
    growthStack: [
      "Technical Product & Category SEO",
      "Meta, TikTok & Google Shopping Ads",
      "Conversion Rate Optimization",
    ],
    primaryService: "website-design-development",
  },
  {
    label: "Education, Academies & Training Centers",
    iconName: "graduation",
    summary:
      "Branded LMS portals, student registration workflows, interactive quizzes, and course landing pages built to scale enrollments.",
    webStack: [
      "Custom LMS & Course Web Portals",
      "Student Enrollment & Quiz Systems",
      "Cohort Sales Landing Pages",
    ],
    growthStack: [
      "Course SEO & Academy Content",
      "YouTube, Meta & Search Enrollment Ads",
      "Institutional Brand Identity",
    ],
    primaryService: "lms-elearning",
  },
  {
    label: "B2B & Professional Service Firms",
    iconName: "briefcase",
    summary:
      "Authoritative multi-page corporate websites in Next.js or WordPress that showcase expertise, rank on Google, and capture leads.",
    webStack: [
      "Multi-Page Next.js & WordPress Sites",
      "Case Study & Service Architecture",
      "API & CRM Consultation Forms",
    ],
    growthStack: [
      "Commercial B2B SEO & Schema",
      "Google Search & LinkedIn Ads",
      "Corporate Brand & Pitch Decks",
    ],
    primaryService: "website-design-development",
  },
  {
    label: "Hotels, Resorts & Hospitality",
    iconName: "building",
    summary:
      "Editorial hospitality websites with fast media galleries, room showcases, and direct-booking inquiry flows that lower OTA fees.",
    webStack: [
      "Luxury Hospitality Web Design",
      "Optimized High-Res Photo Galleries",
      "Direct Booking & Inquiry Forms",
    ],
    growthStack: [
      "Local & Destination SEO",
      "High-Intent Google Search Ads",
      "Hospitality Brand Visuals",
    ],
    primaryService: "website-design-development",
  },
  {
    label: "Restaurants, Cafés & Food Brands",
    iconName: "utensils",
    summary:
      "Mobile-first menu and table-booking websites paired with Google Maps optimization and scroll-stopping social visuals.",
    webStack: [
      "Fast Mobile Menu & Booking Sites",
      "Multi-Location Branch Pages",
      "WhatsApp & Reservation Links",
    ],
    growthStack: [
      "Google Business Profile & Local SEO",
      "Instagram, Facebook & TikTok Reels",
      "Geo-Targeted Local Promotions",
    ],
    primaryService: "wordpress-elementor",
  },
  {
    label: "Clinics, Healthcare & Wellness",
    iconName: "calendar",
    summary:
      "Clean, trust-building medical and clinic websites with specialist profiles, appointment forms, and top Google Maps visibility.",
    webStack: [
      "Trust-First Clinic Web Portals",
      "Treatment & Doctor Landing Pages",
      "Frictionless Appointment Forms",
    ],
    growthStack: [
      "Local Healthcare SEO & Schema",
      "Google Search & Meta Lead Ads",
      "Patient-Friendly Web Copy",
    ],
    primaryService: "seo-services",
  },
  {
    label: "Real Estate, Construction & Home Services",
    iconName: "office",
    summary:
      "Dedicated project showcase sites and fast WordPress/Elementor landing pages wired directly to WhatsApp and CRM lead pipelines.",
    webStack: [
      "Project Showcase Web Portals",
      "WordPress & Elementor Landing Kits",
      "WhatsApp & CRM Lead Integration",
    ],
    growthStack: [
      "Local Area SEO Service Pages",
      "Meta Lead-Gen & Google PPC",
      "Promotional Project Collateral",
    ],
    primaryService: "wordpress-elementor",
  },
  {
    label: "Coaches, Consultants & Personal Brands",
    iconName: "book",
    summary:
      "Authority personal-brand websites, lead magnet landing pages, and custom LMS portals that turn expertise into scalable revenue.",
    webStack: [
      "Authority Personal Brand Websites",
      "LMS Course & Membership Portals",
      "Lead Magnet Landing Pages",
    ],
    growthStack: [
      "Conversion Copywriting & Blogs",
      "Social Media Content Calendars",
      "Paid Funnel Amplification",
    ],
    primaryService: "branding-creative-design",
  },
  {
    label: "Growing SMBs & Multi-Branch Brands",
    iconName: "zap",
    summary:
      "Replace slow one-page sites with a fast, scalable multi-page web platform built to grow across new services and locations.",
    webStack: [
      "Scalable Multi-Page Web Architecture",
      "Ongoing Speed & Security Care",
      "GA4 & Conversion Tracking",
    ],
    growthStack: [
      "90-Day Web & SEO Roadmap",
      "Multi-Location Local SEO",
      "Cohesive Brand & Ad Creatives",
    ],
    primaryService: "digital-marketing-strategy",
  },
  {
    label: "SaaS Startups & Tech Platforms",
    iconName: "zap",
    summary:
      "High-velocity Next.js product marketing sites, interactive calculators, and conversion funnels built to turn trial signups into recurring revenue.",
    webStack: [
      "Next.js Product & Docs Websites",
      "Interactive ROI & Pricing Tools",
      "Subscription Onboarding Funnels",
    ],
    growthStack: [
      "High-Intent SaaS SEO",
      "Search & Retargeting Campaigns",
      "Product Brand Positioning",
    ],
    primaryService: "website-design-development",
  },
  {
    label: "POS, Retail & Logistics Enterprises",
    iconName: "building",
    summary:
      "Enterprise web portals, multi-branch digital catalogs, and B2B lead generation engines tailored for POS, ERP, and supply-chain operators.",
    webStack: [
      "Enterprise Service & Demo Portals",
      "Multi-Branch Location Architecture",
      "CRM & Lead Routing Workflows",
    ],
    growthStack: [
      "B2B Search & LinkedIn Demand",
      "Technical & Local SEO",
      "Sales Enablement Collateral",
    ],
    primaryService: "digital-marketing-strategy",
  },
];

export const VISION_SLIDES: VisionSlide[] = [
  {
    title: "Our Web-First Mission",
    sub: "Techvelia Marketing · Built for Speed & Conversion",
    quote:
      "To engineer fast, accessible, and conversion-focused websites, WordPress platforms, and LMS portals paired with measurable SEO and digital marketing that deliver sustainable business growth.",
  },
  {
    title: "Our Engineering Vision",
    sub: "Clean Code. Real Impact.",
    quote:
      "To become the trusted web development and digital growth partner for ambitious businesses worldwide — replacing slow templates with custom digital experiences that rank, convert, and scale.",
  },
  {
    title: "Our Web + Growth Philosophy",
    sub: "Your Partner in Digital Growth",
    quote:
      "Traffic only pays off when your website earns trust in under two seconds. By uniting clean web engineering, Technical SEO, brand UI, and performance marketing under one roof, every click goes further.",
  },
];

export const ARTICLES: InsightArticle[] = [
  {
    slug: "wordpress-elementor-vs-nextjs-speed-seo",
    categoryBadge: "Web Development",
    badge: "Techvelia Web Studio · Architecture Guide",
    author: "Techvelia Web Studio",
    topic: "Next.js vs WordPress",
    readTime: "4 min read",
    title:
      "WordPress & Elementor vs. Next.js: Picking the Best Stack for Speed & SEO",
    desc: "Choosing the right web development stack directly impacts your Core Web Vitals, Google rankings, and team agility. Here is our engineering guide to selecting between Next.js and WordPress/Elementor.",
    serviceOption: "Website Design & Development",
    image: "/assets/insight_nextjs_wp.jpg",
    imageAlt: "Next.js vs WordPress Core Web Vitals Speed Benchmark",
    takeaways: [
      "Next.js + Tailwind targets 95+ Lighthouse Performance with edge delivery",
      "Lean WordPress + Elementor gives marketing teams drag-and-drop control",
      "Dedicated service pages beat one-page sites for Google SEO every time",
      "AVIF/WebP images & self-hosted fonts cut mobile load times dramatically",
      "Structured JSON-LD schema helps pages win rich search results",
      "Always match your stack to your publishing workflow and scale roadmap",
    ],
    sections: [
      {
        heading: "When Next.js + Tailwind CSS Wins",
        paragraphs: [
          "If high Lighthouse performance, rock-solid security, custom interactive components, and fast edge delivery are top priorities, Next.js App Router with Tailwind CSS excels. Pages prerender to static HTML, images auto-convert to AVIF/WebP, and fonts self-host to keep Cumulative Layout Shift minimal.",
        ],
      },
      {
        heading: "When WordPress & Elementor Pro Shines",
        paragraphs: [
          "If your marketing team publishes new blog posts, edits seasonal offers, or launches visual landing pages every week without touching code, a cleanly engineered WordPress + Elementor Pro build (with minimal plugins, proper caching, and RankMath/Yoast SEO) delivers both visual freedom and strong rankings.",
        ],
      },
    ],
  },
  {
    slug: "scalable-lms-portals-for-modern-academies",
    categoryBadge: "Web Portals & LMS",
    badge: "Techvelia Web Studio · LMS Blueprint",
    author: "Techvelia Web Studio",
    topic: "LMS Engineering",
    readTime: "4 min read",
    title:
      "Building High-Converting LMS Portals & Student Enrollment Funnels",
    desc: "Training institutes and academies need more than a course upload page — they need a branded student web portal paired with persuasive course landing pages and seamless registration flows.",
    serviceOption: "LMS & E-Learning",
    image: "/assets/insight_lms_growth.jpg",
    imageAlt: "Modern Academy LMS and Course Web Portal",
    takeaways: [
      "Replace manual WhatsApp registration with self-service student portals",
      "Organize courses with video modules, quizzes, and automated certificates",
      "Give instructors clean dashboards to track student progress",
      "Build outcome-focused landing pages for every flagship course",
      "Integrate seamless online payments and instant course unlocking",
      "Pair your portal with targeted search and social enrollment funnels",
    ],
    sections: [
      {
        heading: "Owning Your Academy Brand & Student Experience",
        paragraphs: [
          "Hosting courses on generic third-party marketplaces forces you to compete on price and surrender your student relationship. A dedicated LMS web portal on your own domain builds institutional authority, streamlines registrations, automates quizzes and certificates, and makes upselling advanced cohorts seamless.",
        ],
      },
      {
        heading: "Engineering Speed & Simplicity for Learners",
        paragraphs: [
          "Clean mobile-first student portals increase course completion rates while structured instructor dashboards save hours of weekly administration. Combined with clear course landing pages, modern academies can scale enrollments effortlessly.",
        ],
      },
    ],
  },
  {
    slug: "landing-page-ad-alignment-roas-playbook",
    categoryBadge: "Landing Pages & CRO",
    badge: "Techvelia Web Studio · Conversion Playbook",
    author: "Techvelia Growth Desk",
    topic: "Web UX & CRO",
    readTime: "5 min read",
    title:
      "Why Ad-to-Landing-Page Alignment Improves ROAS & Cuts Cost Per Lead",
    desc: "Most campaigns don't have a traffic problem — they have a website conversion disconnect. Discover 5 practical web UX and speed rules teams use to turn clicks into booked consultations.",
    serviceOption: "Digital Marketing Strategy",
    image: "/assets/insight_roas_cro.jpg",
    imageAlt: "Landing Page Conversion Rate Optimization Comparison",
    takeaways: [
      "Mirror your campaign hook directly in the landing page hero headline",
      "Keep above-the-fold mobile hero views lightweight and instant to read",
      "Lead with clear outcomes and proof rather than vague agency jargon",
      "Keep consultation forms frictionless with clear next-step expectations",
      "Use one clear primary CTA instead of distracting navigation dead-ends",
      "Track real form submissions with GA4 and server-side conversion APIs",
    ],
    sections: [
      {
        heading: "Closing the Post-Click Gap With Better Web UX",
        paragraphs: [
          "When a prospect clicks a search result or ad promising a specific solution and lands on a slow homepage talking about ten unrelated things, cognitive friction kills momentum within seconds. Aligning your headline, social proof, responsiveness, and call-to-action on a dedicated landing page improves lead capture without spending extra on traffic.",
        ],
      },
      {
        heading: "Speed Is a Conversion Feature",
        paragraphs: [
          "Most service and e-commerce clicks happen on mobile devices. Trimming mobile load overhead with optimized images, lean CSS, and clean Next.js or tuned WordPress delivery directly supports higher completed inquiry rates.",
        ],
      },
    ],
  },
  {
    slug: "meta-ads-google-search-technical-seo",
    categoryBadge: "Technical SEO & Ads",
    badge: "Techvelia Growth Desk · Search & Media",
    author: "Techvelia Growth Desk",
    topic: "Technical SEO + Ads",
    readTime: "5 min read",
    title:
      "How Technical SEO, Google Search & Meta Ads Compound Website Growth",
    desc: "Great web development sets the stage — pairing clean Technical & Local SEO with high-intent Google Search and retargeting Meta Ads creates sustainable momentum for your site.",
    serviceOption: "Search Engine Optimization (SEO)",
    image: "/assets/insight_paid_seo.jpg",
    imageAlt: "Technical SEO and Paid Search Compounding Growth",
    takeaways: [
      "Build fast, semantic service pages that Google indexes cleanly",
      "Add FAQ & Service JSON-LD schema for richer search visibility",
      "Capture immediate buyer intent with Google Search PPC",
      "Retarget warm website visitors across Meta & TikTok",
      "Optimize Local SEO & Google Business Profile for regional calls",
      "Track every website inquiry via GA4 & Meta Conversion API",
    ],
    sections: [
      {
        heading: "Why Technical SEO Starts in the Codebase",
        paragraphs: [
          "Search performance isn't an afterthought bolted onto a finished site — it begins with clean URL architecture, semantic heading hierarchy, healthy Core Web Vitals (LCP, INP, CLS), canonical hygiene, and structured JSON-LD schema. Once your website foundation is fast and crawlable, every SEO and ad campaign performs better.",
        ],
      },
      {
        heading: "Compounding Paid Speed With Organic Authority",
        paragraphs: [
          "Google Search and Meta Ads bring qualified visitors to your new website immediately on launch day, while Technical SEO, Local SEO, and helpful playbooks build free organic traffic equity that supports long-term lead acquisition.",
        ],
      },
    ],
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    q: "Which web development technologies does Techvelia specialize in?",
    a: "We specialize in custom websites built with Next.js, React, Tailwind CSS, and TypeScript, as well as custom WordPress & Elementor Pro builds, WooCommerce storefronts, and branded LMS e-learning portals.",
  },
  {
    q: "Will my new website be fast, mobile-responsive, and SEO-friendly?",
    a: "Yes. Every website we build targets 95+ Lighthouse Performance and is optimized for Core Web Vitals (LCP, INP, and CLS) with AVIF/WebP image optimization, self-hosted fonts, clean semantic HTML, XML sitemaps, and JSON-LD schema markup.",
  },
  {
    q: "Can Techvelia also handle SEO, branding, and paid ads after building our website?",
    a: "Yes. Having our web developers, UI designers, SEO specialists, and ad strategists on one team ensures your landing pages, speed, brand identity, and campaigns stay 100% aligned.",
  },
  {
    q: "Do you offer ongoing website maintenance and monthly growth support?",
    a: "Absolutely. You can hire us for a one-time custom website, WordPress/Elementor build, or LMS portal, or continue on a monthly retainer for web updates, backups, speed care, SEO content, and ads.",
  },
];
