export type CaseStudyDetails = {
  client?: string;
  timeline?: string;
  role?: string;
  challenge?: string;
  goals?: string[];
  scope?: string[];
  process?: Array<{ title: string; description: string }>;
  technology?: string[];
  clientQuote?: { text: string; attribution: string };
  outcomes?: Array<{ metric: string; before: string; after: string; period: string; evidenceUrl?: string }>;
  screenshots?: Array<{ src: string; alt: string; caption: string; width: number; height: number }>;
};

type ProjectRecord = {
  slug: string;
  title: string;
  category: string;
  badge: string;
  href: string;
  image: string;
  variant: "featured" | "tall" | "default";
  summary: string;
  features: string[];
  screenshotWidth?: number;
  screenshotHeight?: number;
  caseStudy?: CaseStudyDetails;
};

const projects: ProjectRecord[] = [
  { slug: "alif-estates", title: "Alif Estates", category: "Real Estate", badge: "Property Advisory", href: "https://alifestates.ae/", image: "alif-estates.png", screenshotWidth: 1899, screenshotHeight: 870, variant: "featured", summary: "Alif Estates presents Dubai property advisory services to buyers and investors.", features: ["Dedicated sections for advisory services and property developers", "Prominent consultation booking and contact paths"] },
  { slug: "gtg-learn", title: "GTG Learn", category: "Online Learning", badge: "Ongoing", href: "https://gtglearn.com/", image: "gtg-learn.png", screenshotWidth: 1918, screenshotHeight: 1215, variant: "tall", summary: "GTG Learn presents online courses and branded academies for schools and organisations.", features: ["Course discovery, student sign-in and an institutional enquiry path", "The platform showcases branded academies, video lessons, certificates and online payments"] },
  { slug: "gamified-lsd", title: "Gamified LSD", category: "Education", badge: "Gamified Learning", href: "https://gamifiedlsd.com/", image: "gamified-lsd.png", screenshotWidth: 1919, screenshotHeight: 1279, variant: "tall", summary: "Gamified LSD presents a life-skills programme for secondary students at Sekolah Henry Gurney.", features: ["English and Malay navigation, course discovery and student login", "The site presents choices, points, achievement badges and leaderboards as part of the learning experience"] },
  { slug: "cargo-dash", title: "CargoDash", category: "Logistics", badge: "Instant Route Quotes", href: "https://cargodash.co.uk/", image: "cargo-dash.jpg", variant: "default", summary: "CargoDash is a UK courier and time-critical logistics website.", features: ["Instant quote form with collection point, destination and vehicle selection", "Routes to delivery tracking, collection booking and business account enquiries"] },
  { slug: "manchester-beds", title: "Manchester Beds", category: "E-commerce", badge: "Furniture Store", href: "https://manchesterbeds.co.uk/", image: "manchester-beds.png", screenshotWidth: 1914, screenshotHeight: 1280, variant: "tall", summary: "Manchester Beds is an online shop for beds, mattresses and upholstered furniture.", features: ["Product search and navigation by furniture category", "Customer account, shopping cart and order tracking entry points"] },
  { slug: "advancing-individuals", title: "Advancing Individuals", category: "Digital Marketing", badge: "Google Ads Enquiries", href: "https://advancingindividuals.com/", image: "advancing-individuals.jpg", variant: "default", summary: "Advancing Individuals presents Google Ads services for home-service businesses.", features: ["Campaign and industry information for prospective clients", "An account audit enquiry form and a consultation call to action"] },
  { slug: "swift-key-and-lock", title: "Swift Key & Lock", category: "Local Services", badge: "Emergency Locksmith", href: "https://www.swiftkeyandlock.com/", image: "swift-key-and-lock.jpg", variant: "default", summary: "Swift Key & Lock serves residential, commercial and automotive customers on Florida’s Treasure Coast.", features: ["Prominent click-to-call action for emergency enquiries", "Service-area information, locksmith services, FAQs and reviews"] },
  { slug: "the-packet-academy", title: "The Packet Academy", category: "Online Learning", badge: "Ongoing", href: "https://thepacketacademy.com/", image: "the-packet-academy.png", screenshotWidth: 1916, screenshotHeight: 975, variant: "default", summary: "The Packet Academy teaches technology concepts through interactive learning for young students.", features: ["Course, game, parent and school sections with student sign-in", "The site presents practical labs, mini-games and XP rewards"] },
  { slug: "rik-joinery", title: "RIK Joinery", category: "Custom Interiors", badge: "Quote Enquiries", href: "https://rikjoinery.com.au/", image: "rik-joinery.jpg", variant: "default", summary: "RIK Joinery showcases custom interiors and joinery services in Canberra.", features: ["Service sections for kitchens, wardrobes, laundries and other interiors", "Quote requests and direct phone contact"] },
  { slug: "reyan-electronics", title: "Reyan Electronics", category: "E-commerce", badge: "Electronics Store", href: "https://www.reyanelectronics.ae/", image: "reyan-electronics.jpg", variant: "default", summary: "Reyan Electronics is an online electronics storefront serving the UAE.", features: ["Category and brand browsing for products such as laptops and phones", "Shopping features including wishlist, product comparison and cart access"] },
];

export const PROJECTS = projects.map((project) => ({
  ...project,
  image: `/assets/projects/${project.image}`,
  imageAlt: `${project.title} website screenshot`,
  screenshotWidth: project.screenshotWidth ?? 1366,
  screenshotHeight: project.screenshotHeight ?? 850,
}));
