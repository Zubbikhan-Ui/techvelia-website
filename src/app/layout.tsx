import { SITE_ORIGIN } from "@/lib/site-url";
import type { Metadata } from "next";
import { DM_Sans, Kumbh_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { SiteProvider } from "@/components/SiteContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DetailModal } from "@/components/DetailModal";
import { JsonLd } from "@/components/JsonLd";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const kumbhSans = Kumbh_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-kumbh-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default:
      "Techvelia — Built for Business. Designed for Growth. | Digital Platforms, Web & Growth",
    template: "%s | Techvelia",
  },
  description:
    "Techvelia delivers custom Next.js websites, WordPress & Elementor Pro platforms, LMS portals, Technical SEO, and performance-driven digital growth systems built for speed and responsiveness.",
  keywords: [
    "Techvelia",
    "Digital Platforms",
    "Custom Website Development",
    "Next.js Web Development",
    "WordPress Elementor Solutions",
    "LMS E-Learning Development",
    "E-Commerce Web Design",
    "Technical SEO Services",
    "Core Web Vitals Optimization",
    "Lighthouse Performance",
    "Paid Ads",
    "Brand Identity",
  ],
  openGraph: {
    title: "Techvelia — Built for Business. Designed for Growth.",
    description:
      "Intelligent digital platforms, powerful websites, LMS portals, Technical SEO & performance growth solutions engineered for modern businesses.",
    type: "website",
    url: SITE_ORIGIN,
    siteName: "Techvelia",
  },
};

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Techvelia",
  url: SITE_ORIGIN,
  email: "hello@techvelia.com",
  slogan: "Built for Business. Designed for Growth.",
  description:
    "Digital platforms, web engineering, and performance marketing company specializing in custom Next.js websites, WordPress & Elementor, LMS portals, Technical SEO, UI/UX design, and conversion marketing.",
  areaServed: "Worldwide",
  serviceType: [
    "Custom Website Design & Development",
    "Next.js & React Web Engineering",
    "WordPress & Elementor Development",
    "LMS & E-Learning Portal Development",
    "Technical & Local SEO",
    "Digital Growth Strategy & CRO",
    "Paid Advertising & Landing Pages",
    "UI/UX Systems & Brand Identity",
    "Website Copywriting & Maintenance",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${dmSans.variable} ${kumbhSans.variable} scroll-smooth`}
    >
      <body className="bg-tv-white text-tv-body font-body leading-[1.75] antialiased overflow-x-hidden">
        <JsonLd data={ORGANIZATION_SCHEMA} />
        <SiteProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <DetailModal />
        </SiteProvider>
      </body>
    </html>
  );
}
