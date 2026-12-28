const projects = [
  { slug: "alif-estates", title: "Alif Estates", category: "Real Estate", badge: "Property Advisory", href: "https://alifestates.ae/", image: "alif-estates.png", variant: "featured" },
  { slug: "gtg-learn", title: "GTG Learn", category: "Online Learning", badge: "Ongoing", href: "https://gtglearn.com/", image: "gtg-learn.png", variant: "tall" },
  { slug: "gamified-lsd", title: "Gamified LSD", category: "Education", badge: "Gamified Learning", href: "https://gamifiedlsd.com/", image: "gamified-lsd.png", variant: "tall" },
  { slug: "cargo-dash", title: "CargoDash", category: "Logistics", badge: "Instant Route Quotes", href: "https://cargodash.co.uk/", image: "cargo-dash.jpg", variant: "default" },
  { slug: "manchester-beds", title: "Manchester Beds", category: "E-commerce", badge: "Furniture Store", href: "https://manchesterbeds.co.uk/", image: "manchester-beds.png", variant: "tall" },
  { slug: "advancing-individuals", title: "Advancing Individuals", category: "Digital Marketing", badge: "Google Ads Enquiries", href: "https://advancingindividuals.com/", image: "advancing-individuals.jpg", variant: "default" },
  { slug: "swift-key-and-lock", title: "Swift Key & Lock", category: "Local Services", badge: "Emergency Locksmith", href: "https://www.swiftkeyandlock.com/", image: "swift-key-and-lock.jpg", variant: "default" },
  { slug: "the-packet-academy", title: "The Packet Academy", category: "Online Learning", badge: "Ongoing", href: "https://thepacketacademy.com/", image: "the-packet-academy.png", variant: "default" },
  { slug: "rik-joinery", title: "RIK Joinery", category: "Custom Interiors", badge: "Quote Enquiries", href: "https://rikjoinery.com.au/", image: "rik-joinery.jpg", variant: "default" },
  { slug: "reyan-electronics", title: "Reyan Electronics", category: "E-commerce", badge: "Electronics Store", href: "https://www.reyanelectronics.ae/", image: "reyan-electronics.jpg", variant: "default" },
];

export const HOME_PROJECTS = projects.map((project) => ({
  ...project,
  image: `/assets/projects/${project.image}`,
  imageAlt: `${project.title} website screenshot`,
}));
