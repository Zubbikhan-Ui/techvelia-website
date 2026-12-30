type Study = {
  heading: string;
  facts: string[];
  brief: string;
  steps: string[];
  feature: string[];
  focus: string[];
  summary: string[];
  details: string[][];
  captions: string[];
};
export const studies: Record<string, Study> = {
  "cargo-dash": {
    heading: "A courier quote starts with two postcodes.",
    facts: [
      "UK logistics",
      "Same-day delivery",
      "Route calculator",
      "Business accounts",
    ],
    brief:
      "A business sending a production part across the UK needs to know when it can arrive and what the journey will cost. CargoDash puts those questions at the start of the page, alongside options for dedicated vehicles and palletised freight.",
    steps: ["Collection", "Destination", "Delivery type", "Quote", "Tracking"],
    feature: [
      "Price the journey",
      "The quote panel takes collection and delivery postcodes and offers familiar routes such as London to Birmingham. A dispatcher can choose a destination type, from a hospital to a retail branch, before requesting a price and estimated arrival.",
    ],
    focus: [
      "A booking on the move",
      "The mobile layout introduces the delivery options first, then gives the calculator the full width of the screen. The two addresses stay together in a single form.",
      "A separate route for tracking",
      "A returning customer can go directly to Track Delivery. Business accounts and sign-in have their own links in the header.",
    ],
    summary: [
      "From documents to freight",
      "A small envelope and a pallet call for different vehicles. The service pages help a sender decide what to request.",
    ],
    details: [
      [
        "Vehicle selection",
        "Transport illustrations show the range of vehicle sizes available for a dedicated run.",
      ],
      [
        "Industry context",
        "Examples such as manufacturing and healthcare put time-sensitive deliveries in context.",
      ],
      [
        "Dispatch support",
        "Phone and email details give senders a route to discuss unusual collection requirements.",
      ],
    ],
    captions: [
      "Instant quote and route calculator",
      "Vehicle options",
      "Courier service options",
      "Mobile delivery overview",
      "Mobile quote form",
      "Booking process",
      "Industry coverage",
      "Business account options",
      "Delivery tracking",
    ],
  },
  "advancing-individuals": {
    heading: "Following a Google Ads lead through to a booked job.",
    facts: ["Google Ads", "Home services", "Account audits", "Lead tracking"],
    brief:
      "A contractor may receive plenty of calls while booking very few jobs. The agency’s website shows where that gap can occur and lets a business owner describe the problem before an audit.",
    steps: ["Search", "Ad click", "Enquiry", "Call review", "Booked job"],
    feature: [
      "Where did the lead go?",
      "A visual walkthrough follows a prospect from a search to a call or form entry. It then shows the agency’s follow-up work, including tagging the conversation and linking a booked job to its original lead.",
    ],
    focus: [
      "An audit request on mobile",
      "The opening section pairs the agency’s offer with a short form. A business owner can enter contact details and choose what is happening with their ads.",
      "Different starting points",
      "The choices distinguish a new advertiser from a contractor receiving irrelevant calls or dealing with a suspended account.",
    ],
    summary: [
      "What the audit covers",
      "The page explains what access the agency needs and what a prospective client can expect back.",
    ],
    details: [
      [
        "Read-only access",
        "The audit offer specifies read access so an owner knows the level of permission involved.",
      ],
      [
        "Service context",
        "Industry examples help contractors recognise the types of enquiries the agency handles.",
      ],
      [
        "Written findings",
        "The offer includes a written summary that the business owner can refer to after the review.",
      ],
    ],
    captions: [
      "Google Ads audit request",
      "Lead journey diagram",
      "Service industries",
      "Mobile introduction",
      "Mobile audit form",
      "Campaign management",
      "Advertising services",
      "Client feedback",
      "Account audit information",
    ],
  },
  "swift-key-and-lock": {
    heading: "Local locksmith help within reach.",
    facts: [
      "Port St. Lucie",
      "Treasure Coast",
      "Locksmith services",
      "Phone enquiries",
    ],
    brief:
      "Someone locked out of a vehicle needs a phone number immediately. A homeowner planning a lock change needs more detail. Swift Key & Lock gives both visitors a clear starting point on the same page.",
    steps: [
      "Find help",
      "Choose service",
      "Check area",
      "Review options",
      "Call",
    ],
    feature: [
      "Start with the lock",
      "Photographs separate automotive, residential and commercial work. A visitor can recognise the relevant service before reading about the specific type of key, lock or access problem.",
    ],
    focus: [
      "A call from the roadside",
      "The mobile header keeps the phone number close to the emergency message. The first screen gives a caller a way to reach the business before browsing the full service list.",
      "Confirm local coverage",
      "The service-area section pairs nearby communities with a map of the Treasure Coast so visitors can check their location.",
    ],
    summary: [
      "Before the call",
      "Service descriptions, customer reviews and local contact information support visitors comparing locksmiths for planned work.",
    ],
    details: [
      [
        "Automotive",
        "Vehicle key services sit alongside emergency lockout help.",
      ],
      [
        "Residential",
        "Homeowners can explore lock services before calling about a specific door.",
      ],
      [
        "Business premises",
        "Commercial enquiries have a dedicated service category and access to the same local team.",
      ],
    ],
    captions: [
      "Emergency locksmith homepage",
      "Service categories",
      "Automotive and property services",
      "Mobile emergency contact",
      "Mobile service selection",
      "Emergency call prompt",
      "Treasure Coast coverage",
      "Customer reviews",
      "Lockout contact",
    ],
  },
  "rik-joinery": {
    heading: "From a room idea to a custom joinery quote.",
    facts: [
      "Canberra",
      "Custom interiors",
      "Project photography",
      "Quote requests",
    ],
    brief:
      "A homeowner planning a kitchen or wardrobe needs examples of the finish and an idea of how the work will proceed. RIK Joinery combines a room-by-room service guide with a gallery of completed interiors.",
    steps: [
      "Choose a room",
      "View examples",
      "Explore finishes",
      "Review process",
      "Request quote",
    ],
    feature: [
      "Browse by room",
      "The service grid uses a different photograph for each type of joinery. Visitors can start with a kitchen, wardrobe or laundry and use the examples to narrow down their requirements.",
    ],
    focus: [
      "Planning from a phone",
      "The mobile page opens with finished cabinetry and a direct quote action. The introduction then pairs the workshop’s approach with a close look at its work.",
      "Talk through the details",
      "A phone link offers an alternative when a homeowner needs to explain an unusual layout or discuss a custom fit.",
    ],
    summary: [
      "A closer look at the work",
      "The page moves from broad service categories to individual examples and the steps involved in a project.",
    ],
    details: [
      [
        "Finished spaces",
        "Wide room views show how cabinets fit around appliances and work surfaces.",
      ],
      [
        "Construction details",
        "Closer images highlight doors, shelving and internal storage.",
      ],
      [
        "Project process",
        "A sequence of illustrated steps explains what follows the initial enquiry.",
      ],
    ],
    captions: [
      "Canberra joinery homepage",
      "Room-by-room services",
      "Project photography",
      "Mobile quote entry",
      "Mobile company introduction",
      "Company profile",
      "Joinery questions",
      "Project gallery introduction",
      "Project process",
    ],
  },
  "the-packet-academy": {
    heading: "A first network for curious minds aged nine and up.",
    facts: [
      "Online learning",
      "Interactive games",
      "Practical labs",
      "Ongoing",
    ],
    brief:
      "Networking concepts can feel abstract to a child who has never seen a packet move. The Packet Academy pairs bite-sized lessons with games and downloadable activities, giving children a way to practise each new idea.",
    steps: ["Explore", "Watch", "Play", "Practise", "Quiz"],
    feature: [
      "Choose a learning path",
      "Illustrated course cards introduce networking, cybersecurity, cloud computing and AI. Learners can pick a topic, watch a short explanation and apply it in a sorting game or a practical lab.",
    ],
    focus: [
      "A game or a lesson?",
      "The opening screen gives learners two ways to start. They can explore lessons or try a mini-game before choosing a course.",
      "Support for adults",
      "Parents and schools have separate navigation links for exploring the programme. A dictionary gives learners a place to look up unfamiliar terms.",
    ],
    summary: [
      "Practice in short sessions",
      "Ten-minute missions combine screen-based activities with lab sheets that learners can take away from the device.",
    ],
    details: [
      [
        "Hands-on labs",
        "Downloadable sheets turn a concept into an activity learners can work through.",
      ],
      [
        "Progress cues",
        "XP, badges and levels help children see what they have completed.",
      ],
      [
        "Quick checks",
        "Quizzes let learners revisit the material after a game or video.",
      ],
    ],
    captions: [
      "Learning platform homepage",
      "Programme pathways",
      "Technology topics",
      "Mobile course entry",
      "Mobile learning features",
      "Learning approach",
      "Parent guidance",
      "Classroom learning",
      "Interactive modules",
    ],
  },
  "reyan-electronics": {
    heading: "Finding the right device in a broad electronics catalogue.",
    facts: ["UAE retail", "Electronics", "Product comparison", "Online store"],
    brief:
      "A shopper might arrive looking for a particular phone brand or with only a budget and a product type in mind. Reyan Electronics offers several routes into the same catalogue, including categories, brands and featured deals.",
    steps: ["Browse", "Shortlist", "Compare", "Add to cart", "Account"],
    feature: [
      "Browse by product type",
      "Featured categories put laptops, phones and accessories within reach of the homepage. A shopper who already knows the manufacturer can use the brand directory to narrow the choice.",
    ],
    focus: [
      "Shopping on a smaller screen",
      "Mobile visitors see featured offers followed by category tiles and product cards. Each card brings the product image and pricing together for a quick scan.",
      "Keep a shortlist",
      "Wishlist and comparison controls serve different purposes. A shopper can save an item for later or line up options before choosing one.",
    ],
    summary: [
      "From offers to a basket",
      "Product discovery continues beyond the main promotion with dedicated areas for best sellers, brands and current deals.",
    ],
    details: [
      [
        "Promotions",
        "Flash deals and featured campaigns surface selected devices at the top of the store.",
      ],
      [
        "Comparison",
        "The compare action helps shoppers review alternatives before adding a product to the cart.",
      ],
      [
        "Account access",
        "The account and basket links give returning customers a direct way back into the shopping flow.",
      ],
    ],
    captions: [
      "Electronics storefront",
      "Featured categories",
      "Product cards",
      "Mobile promotion",
      "Mobile categories",
      "Laptop selection",
      "Accessories",
      "Featured brands",
      "Store navigation",
    ],
  },
  "manchester-beds": {
    heading: "Shopping for a bed by size, style and fit.",
    facts: [
      "UK retail",
      "Bespoke furniture",
      "Product catalogue",
      "Order tracking",
    ],
    brief:
      "A shopper replacing a mattress may already know the size. A customer furnishing an unusual space may need a made-to-measure order. Manchester Beds gives standard products and bespoke requests distinct routes through the store.",
    steps: ["Choose style", "Check size", "Explore fabric", "Order", "Track"],
    feature: [
      "Start with dimensions",
      "The menu breaks down bed bases and divans by size, from small single to super king. A custom option takes shoppers beyond the standard range, while separate categories cover mattresses and headboards.",
    ],
    focus: [
      "Planning a bedroom on mobile",
      "The storefront brings product search, category navigation and promotional collections together. Shoppers can move from browsing a style to checking individual products.",
      "Help with a custom fit",
      "Bespoke furniture links cover made-to-measure orders and reupholstery. Phone contact offers a route for discussing exact requirements.",
    ],
    summary: [
      "Before and after delivery",
      "The store connects product selection with practical information for choosing a finish, receiving an order and assembling furniture.",
    ],
    details: [
      [
        "Fabric swatches",
        "A swatch link gives customers a way to investigate material choices before ordering.",
      ],
      [
        "Delivery and assembly",
        "Delivery information and assembly guidance sit alongside the main shopping categories.",
      ],
      [
        "Order history",
        "Account navigation includes orders and saved addresses, with a separate tracking link for delivery updates.",
      ],
    ],
    captions: [
      "Furniture storefront",
      "Furniture selection",
      "Product collection",
      "Mobile storefront",
      "Mobile catalogue",
      "Shopping categories",
      "Furniture range",
      "Store collection",
      "Product details",
    ],
  },
  "gamified-lsd": {
    heading: "Life skills taught through choices and consequences.",
    facts: [
      "Education · Malaysia",
      "WordPress + LearnDash",
      "GLSD Engine",
      "English + Bahasa Melayu",
    ],
    brief:
      "For INTI International University and Sekolah Henry Gurney, the challenge was to give secondary students a safe way to practise difficult conversations. We built a WordPress plugin that turns lessons into branching stories and gives teachers a way to review each group’s progress.",
    steps: [
      "Story design",
      "Mission player",
      "Scoring",
      "Teacher tools",
      "Certification",
    ],
    feature: [
      "One choice changes the story",
      "A classmate challenges you in front of your friends. How do you respond? Across emotional regulation, decision-making and communication, students practise with polls, matching activities, journal entries and branching scenarios.",
    ],
    focus: [
      "A classroom cast students recognise",
      "Students follow recurring characters through peer pressure, anger and conflict. They can switch between English and Bahasa Melayu as they work through a mission.",
      "How progress works",
      "The server checks answers and awards points on the first attempt. Finishing a mission marks the LearnDash lesson complete and updates GamiPress badges and XP.",
    ],
    summary: [
      "From mission to graduation",
      "Teachers can follow progress as students work towards 20 badges across six levels. Completing all 15 missions unlocks the final evaluation.",
    ],
    details: [
      [
        "Teacher Command Center",
        "Teachers see their own groups, review journal entries, adjust points and export grades as a CSV file.",
      ],
      [
        "Student reflections",
        "A seven-question survey asks students to reflect on the programme. Administrators can review the responses in WordPress.",
      ],
      [
        "Champion certificate",
        "Students confirm the name that will appear on their award. The system saves it and generates a printable Grand Champion certificate.",
      ],
    ],
    captions: [
      "Homepage",
      "Classroom challenge · Story artwork",
      "Three-course curriculum",
      "Aiman · Character artwork",
      "Mei · Character artwork",
      "Game features",
      "Future choices · Story artwork",
      "LearnDash · Emotion regulation",
      "Sample champion certificate",
    ],
  },
};
