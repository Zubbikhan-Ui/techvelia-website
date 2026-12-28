type HomeProject = {
  name: string;
  url: string;
  category?: string;
  summary?: string;
  screenshot?: string;
  ongoing?: boolean;
};

export const HOME_PROJECTS: HomeProject[] = [
  {
    name: "Alif Estates",
    url: "https://alifestates.ae/",
    category: "Real estate",
    summary: "Dubai property brokerage, off-plan investment guidance and property management.",
  },
  {
    name: "GTG Learn",
    url: "https://gtglearn.com/",
    ongoing: true,
  },
  {
    name: "Gamified LSD",
    url: "https://gamifiedlsd.com/",
  },
  {
    name: "CargoDash",
    url: "https://cargodash.co.uk/",
    category: "Logistics",
    summary: "Same-day courier website with an instant route quote, delivery tracking and business account enquiries.",
    screenshot: "/assets/projects/cargo-dash.jpg",
  },
  {
    name: "Manchester Beds",
    url: "https://manchesterbeds.co.uk/",
    category: "E-commerce",
    summary: "Online furniture shop for beds, mattresses and headboards, with product search and order tracking.",
    screenshot: "/assets/projects/manchester-beds.jpg",
  },
  {
    name: "Advancing Individuals",
    url: "https://advancingindividuals.com/",
    category: "Marketing",
    summary: "Google Ads service page for home-service businesses, with an account audit form and consultation calls to action.",
    screenshot: "/assets/projects/advancing-individuals.jpg",
  },
  {
    name: "Swift Key & Lock",
    url: "https://www.swiftkeyandlock.com/",
    category: "Local services",
    summary: "Locksmith website with emergency click-to-call, service-area information and a quote enquiry.",
    screenshot: "/assets/projects/swift-key-and-lock.jpg",
  },
  {
    name: "The Packet Academy",
    url: "https://thepacketacademy.com/",
    ongoing: true,
  },
  {
    name: "RIK Joinery",
    url: "https://rikjoinery.com.au/",
    category: "Custom joinery",
    summary: "Canberra joinery website with categorized services for kitchens, wardrobes and other interiors, plus a quote request.",
    screenshot: "/assets/projects/rik-joinery.jpg",
  },
  {
    name: "Reyan Electronics",
    url: "https://www.reyanelectronics.ae/",
    category: "E-commerce",
    summary: "Electronics storefront with category browsing, featured products, wishlist and product comparison.",
    screenshot: "/assets/projects/reyan-electronics.jpg",
  },
];
