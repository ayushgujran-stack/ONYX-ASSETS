export type ProjectPhase = "ongoing" | "completed" | "pre-launch" | "future";

export interface FloorPlanAsset {
  title: string;
  subtitle?: string;
  src: string;
}

export interface UnitPlanSpec {
  unit: string;
  config: string;
  sbaSqFt: string;
  carpetSqFt?: string;
  balconies?: string;
  planImage?: string;
}

export interface ProximityItem {
  landmark: string;
  distance: string;
  category: "Education" | "Healthcare" | "Transit & Retail" | "Landmark";
}

export interface SpecificationCategory {
  title: string;
  items: string[];
}

export interface Property {
  id: string;
  name: string;
  tagline: string;
  category: "tower" | "riverfront" | "suite";
  projectPhase: ProjectPhase;
  status:
    | "Newly Launched"
    | "Ongoing"
    | "Pre-Launch"
    | "Future Vision"
    | "Sold"
    | "Signature Collection"
    | "Exclusive"
    | "Completed";
  location: string;
  mapQuery?: string;
  googleMapsUrl?: string;
  area?: string;
  units?: string;
  totalUnits?: string;
  possession?: string;
  landParcel?: string;
  reraId?: string;
  reraUrl?: string;
  description: string;
  image: string;
  gallery: string[];
  floorPlanImage?: string;
  floorPlans?: FloorPlanAsset[];
  unitPlans?: UnitPlanSpec[];
  proximities?: ProximityItem[];
  specifications?: SpecificationCategory[];
  approvedBanks?: string[];
  architect?: string;
  legalAdvisor?: string;
  features: string[];
  brochureUrl?: string;
  price?: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  project: string;
  projectId: string;
  category:
    | "Luxury Towers"
    | "Riverfront Residences"
    | "Signature Suites"
    | "Completed Villas";
  location: string;
  src: string;
  aspect: "landscape" | "portrait" | "wide";
  mediaType?: "image" | "video";
  poster?: string;
  durationSec?: number;
}

export interface ClientTestimonial {
  name: string;
  tenure: string;
  headline: string;
  quote: string;
}

const SHARED_APARTMENT_SPECS: SpecificationCategory[] = [
  {
    title: "Living & Work Area",
    items: [
      "Main Door in Teakwood / Kinza Luxury Doors",
      "French Windows in UPVC with clear acoustic glazing",
      "Open floor plan with expansive living & dining bays",
      "Dedicated Wi-Fi and adequate TV points in living room",
      "Expansive balcony in living / dining room",
    ],
  },
  {
    title: "Kitchen & Dining",
    items: [
      "Premium quality granite kitchen counter slab",
      "Reticulated piped gas terminal with individual meter",
      "Stainless steel sink with dedicated utility space",
      "Washing machine point in dry utility balcony",
      "Adequate heavy-duty appliance power points",
    ],
  },
  {
    title: "Bedrooms",
    items: [
      "2x4 ft vitrified tile flooring throughout",
      "Flush doors across all bedroom suites",
      "Modular switches with concealed PVC provision for A.C.",
      "Dedicated private balcony & TV point in Master Bedroom",
    ],
  },
  {
    title: "Bath & Sanitary",
    items: [
      "Full waterproofing treatment across all bathrooms",
      "Pressure-checked plumbing & leak-proof draining lines",
      "Hot & cold mixer units with Hindware / Jaquar fittings",
      "Concept series luster / matt ceramic wall tiles",
    ],
  },
];

const SATTVA_APARTMENT_SPECS: SpecificationCategory[] = [
  {
    title: "Living & Work Area",
    items: [
      "Flush doors & UPVC windows with toughened glass",
      "Open floor plan with expansive living & rug area",
      "Dedicated Wi-Fi and TV points in living room",
      "Balcony in living / dining room",
    ],
  },
  {
    title: "Kitchen & Dining",
    items: [
      "Premium quality granite kitchen counter slab",
      "Reticulated piped gas terminal with individual meter",
      "Stainless steel sink with dedicated utility space",
      "Washing machine point in dry balcony",
      "Adequate power points",
    ],
  },
  {
    title: "Bedrooms",
    items: [
      "2x4 ft vitrified tiles and UPVC windows",
      "Flush doors across all bedrooms",
      "Modular switches & PVC provision for A.C.",
      "TV point & private balcony in Master Bedroom",
    ],
  },
  {
    title: "Bath & Sanitary",
    items: [
      "Water-proofing treatment for all bathrooms",
      "Pressure-checked plumbing & leak-proof draining lines",
      "Hot & cold mixer unit in all bathrooms",
      "Concept series luster / matt ceramic wall tiles with Hindware / Cera / Jaquar sanitaryware",
    ],
  },
];

const APPROVED_BANKING_PARTNERS = [
  "HDFC Bank",
  "Canara Bank",
  "State Bank of India (SBI)",
  "Union Bank of India",
  "ICICI Bank Ltd.",
];

// ─── ONGOING RESIDENTIAL APARTMENT LAUNCHES ─────────────────────────
export const ACTIVE_PROPERTIES: Property[] = [
  {
    id: "opulence",
    name: "Opulence by Onyx",
    tagline: "Lavish 2, 3 & 4 BHK Luxury Apartments in Kunjibettu",
    category: "tower",
    projectPhase: "ongoing",
    status: "Ongoing",
    location: "Kunjibettu (Next to Sunag Hospital), Udupi, Karnataka",
    mapQuery: "8QV7+WFR Opulence By Onyx, Kunjibettu, Udupi, Karnataka 576102",
    googleMapsUrl: "https://maps.app.goo.gl/7sw2wGXuV4fxT3ts6?g_st=ic",
    area: "956 – 1,968 sq.ft SBA",
    units: "2, 3 & 4 BHK Luxury Apartments",
    totalUnits: "42 Exclusive Residences",
    possession: "Possession by Dec 2027",
    landParcel: "Kunjibettu • 6 Residential Floors (7 Units/Floor)",
    reraId: "PRM/KA/RERA/1273/318/PR/160426/008587",
    reraUrl: "https://rera.karnataka.gov.in/",
    description:
      "A 42-unit luxury residential development next to Sunag Hospital in Kunjibettu, Udupi. Opulence pairs spacious 2, 3 & 4 BHK flats featuring up to 4 balconies with an exclusive top-floor Sports Arena, dedicated yoga & fitness gym, and walkable proximity to MGM College and Sharada Kalyana Mantapa.",
    image: "/assets/projects/opulence/elevation-day.jpg",
    gallery: [
      "/assets/projects/opulence/elevation-day.jpg",
      "/assets/projects/opulence/elevation-twilight-front.jpg",
      "/assets/projects/opulence/elevation-night-front.jpg",
    ],
    floorPlanImage: "/assets/projects/opulence/floorplan-typical.jpg",
    floorPlans: [
      {
        title: "Typical Floor Plan (CAD)",
        subtitle: "7 Flats per Floor • 2, 3 & 4 BHK (956 – 1,968 sq.ft SBA)",
        src: "/assets/projects/opulence/floorplan-typical.jpg",
      },
    ],
    unitPlans: [
      { unit: "Flat 1", config: "4 BHK Luxury", sbaSqFt: "1,968 sq.ft", balconies: "4 Balconies" },
      { unit: "Flat 2", config: "3 BHK Corner", sbaSqFt: "1,721 sq.ft", balconies: "3–4 Balconies" },
      { unit: "Flat 7", config: "3 BHK Suite", sbaSqFt: "1,565 sq.ft", balconies: "3–4 Balconies" },
      { unit: "Flat 6", config: "2 BHK Spacious", sbaSqFt: "1,295 sq.ft", balconies: "2–3 Balconies" },
      { unit: "Flat 3", config: "2 BHK Classic", sbaSqFt: "1,261 sq.ft", balconies: "2–3 Balconies" },
      { unit: "Flat 5", config: "2 BHK Urban", sbaSqFt: "1,080 sq.ft", balconies: "2–3 Balconies" },
      { unit: "Flat 4", config: "2 BHK Compact", sbaSqFt: "956 sq.ft", balconies: "2–3 Balconies" },
    ],
    proximities: [
      { landmark: "Nearest Bus Stop", distance: "100 Mtrs", category: "Transit & Retail" },
      { landmark: "MGM College", distance: "200 Mtrs", category: "Education" },
      { landmark: "Westside & Baliga Law College", distance: "500 Mtrs", category: "Transit & Retail" },
      { landmark: "Udupi City Bus Stand & Railway Station", distance: "1 Km", category: "Transit & Retail" },
      { landmark: "D-Mart & Kadiyali Temple", distance: "1.4 Km", category: "Landmark" },
      { landmark: "Times Square Mall & Gandhi Hospital", distance: "1.5 – 1.6 Km", category: "Transit & Retail" },
      { landmark: "Shri Krishna Matha & City Centre Mall", distance: "2 Km", category: "Landmark" },
      { landmark: "KMC Hospital & MIT Manipal", distance: "3.0 – 3.2 Km", category: "Healthcare" },
      { landmark: "Malpe Beach", distance: "7 Km", category: "Landmark" },
    ],
    specifications: SHARED_APARTMENT_SPECS,
    approvedBanks: APPROVED_BANKING_PARTNERS,
    architect: "Prime Constructions, Udupi",
    legalAdvisor: "Vani Rao & Associates, Manipal",
    features: [
      "Top-Floor Indoor Sports Arena (Air Hockey, Pool, TT, Foosball, Mini Golf)",
      "Dedicated Yoga Hall & Fitness Gym",
      "Reticulated Gas Supply & 24-Hour Water Supply",
      "2–3 Balconies in 2 BHK & 3–4 Balconies in 3 & 4 BHK",
      "CCTV Surveillance & 24-Hour Security",
      "CREDAI Udupi Member Development",
    ],
    brochureUrl: "/brochures/opulence-brochure.pdf",
    price: "Pricing on Request",
  },
  {
    id: "eminence",
    name: "Eminence by Onyx",
    tagline: "Elevate Your Lifestyle — 2, 3 & 4 BHK Apartments",
    category: "tower",
    projectPhase: "ongoing",
    status: "Newly Launched",
    location: "Gundibail–Kalsanka Corridor, Udupi, Karnataka",
    mapQuery: "9Q42+VC3 Eminence By Onyx, Karnataka Housing Board Colony, Doddangudde, Udupi, Karnataka 576102",
    googleMapsUrl: "https://maps.app.goo.gl/TSC3YnBx7A3pwGn87?g_st=iwb",
    area: "1,078 – 1,805 sq.ft SBA",
    units: "2, 3 & 4 BHK Luxury Apartments",
    totalUnits: "36 Residences (6 Floors)",
    possession: "Possession by Oct 2028",
    landParcel: "Gundibail–Kalsanka • 6 Floors (6 Units/Floor)",
    reraId: "RERA Project (Registration Pending Update)",
    reraUrl: "https://rera.karnataka.gov.in/",
    description:
      "An exclusive 36-unit luxury residential sanctuary in Udupi's sought-after Gundibail–Kalsanka corridor. Eminence features spacious 2, 3 & 4 BHK layouts with up to 4 balconies, dual elevators, a mini party hall, dedicated yoga & fitness gym, and a signature top-floor Sports Arena.",
    image: "/assets/projects/eminence/elevation-front.jpg",
    gallery: [
      "/assets/projects/eminence/elevation-front.jpg",
      "/assets/projects/eminence/elevation-sunset-corner.jpg",
      "/assets/projects/eminence/elevation-night-corner.jpg",
    ],
    floorPlanImage: "/assets/projects/eminence/floorplan-typical.jpg",
    floorPlans: [
      {
        title: "Typical Floor Plan",
        subtitle: "6 Flats per Floor • 2, 3 & 4 BHK (1,078 – 1,805 sq.ft SBA)",
        src: "/assets/projects/eminence/floorplan-typical.jpg",
      },
      {
        title: "Flat 1 — 4 BHK (1,805 sq.ft)",
        subtitle: "Carpet Area: 1,445 sq.ft • Salable Area: 1,805 sq.ft",
        src: "/assets/projects/eminence/flat-1-plan.jpg",
      },
      {
        title: "Flat 2 — 3 BHK (1,695 sq.ft)",
        subtitle: "Carpet Area: 1,363 sq.ft • Salable Area: 1,695 sq.ft",
        src: "/assets/projects/eminence/flat-2-plan.jpg",
      },
      {
        title: "Flat 3 — 2 BHK (1,180 sq.ft)",
        subtitle: "Carpet Area: 936 sq.ft • Salable Area: 1,180 sq.ft",
        src: "/assets/projects/eminence/flat-3-plan.jpg",
      },
      {
        title: "Flat 4 — 2 BHK (1,200 sq.ft)",
        subtitle: "Carpet Area: 947 sq.ft • Salable Area: 1,200 sq.ft",
        src: "/assets/projects/eminence/flat-4-plan.jpg",
      },
      {
        title: "Flat 5 — 2 BHK (1,078 sq.ft)",
        subtitle: "Carpet Area: 835 sq.ft • Salable Area: 1,078 sq.ft",
        src: "/assets/projects/eminence/flat-5-plan.jpg",
      },
      {
        title: "Flat 6 — 3 BHK (1,480 sq.ft)",
        subtitle: "Carpet Area: 1,182 sq.ft • Salable Area: 1,480 sq.ft",
        src: "/assets/projects/eminence/flat-6-plan.jpg",
      },
    ],
    unitPlans: [
      {
        unit: "Flat 1",
        config: "4 BHK Luxury",
        sbaSqFt: "1,805 sq.ft",
        carpetSqFt: "1,445 sq.ft",
        balconies: "3–4 Balconies",
        planImage: "/assets/projects/eminence/flat-1-plan.jpg",
      },
      {
        unit: "Flat 2",
        config: "3 BHK Grand",
        sbaSqFt: "1,695 sq.ft",
        carpetSqFt: "1,363 sq.ft",
        balconies: "3–4 Balconies",
        planImage: "/assets/projects/eminence/flat-2-plan.jpg",
      },
      {
        unit: "Flat 6",
        config: "3 BHK Residence",
        sbaSqFt: "1,480 sq.ft",
        carpetSqFt: "1,182 sq.ft",
        balconies: "3–4 Balconies",
        planImage: "/assets/projects/eminence/flat-6-plan.jpg",
      },
      {
        unit: "Flat 4",
        config: "2 BHK Spacious",
        sbaSqFt: "1,200 sq.ft",
        carpetSqFt: "947 sq.ft",
        balconies: "2–3 Balconies",
        planImage: "/assets/projects/eminence/flat-4-plan.jpg",
      },
      {
        unit: "Flat 3",
        config: "2 BHK Classic",
        sbaSqFt: "1,180 sq.ft",
        carpetSqFt: "936 sq.ft",
        balconies: "2–3 Balconies",
        planImage: "/assets/projects/eminence/flat-3-plan.jpg",
      },
      {
        unit: "Flat 5",
        config: "2 BHK Urban",
        sbaSqFt: "1,078 sq.ft",
        carpetSqFt: "835 sq.ft",
        balconies: "2–3 Balconies",
        planImage: "/assets/projects/eminence/flat-5-plan.jpg",
      },
    ],
    proximities: [
      { landmark: "Nearest Bus Stop", distance: "10 Mtrs", category: "Transit & Retail" },
      { landmark: "Udupi City Bus Stand", distance: "1 Km", category: "Transit & Retail" },
      { landmark: "D-Mart Supermarket", distance: "1.1 Km", category: "Transit & Retail" },
      { landmark: "Shri Krishna Matha, Udupi", distance: "1.4 Km", category: "Landmark" },
      { landmark: "Times Square Mall & Adarsh Hospital", distance: "1.5 – 1.8 Km", category: "Transit & Retail" },
      { landmark: "City Centre Mall & SLVT Temple", distance: "2 Km", category: "Landmark" },
      { landmark: "Kadiyali Temple & MGM College", distance: "2.3 – 2.8 Km", category: "Education" },
      { landmark: "KMC Manipal", distance: "5 Km", category: "Healthcare" },
      { landmark: "Malpe Beach", distance: "7 Km", category: "Landmark" },
    ],
    specifications: SHARED_APARTMENT_SPECS,
    approvedBanks: APPROVED_BANKING_PARTNERS,
    architect: "Prime Constructions, Udupi",
    legalAdvisor: "Vani Rao & Associates, Manipal",
    features: [
      "Top-Floor Indoor Sports Arena (Air Hockey, Pool, TT, Trampoline, Mini Golf)",
      "Mini Party Hall & Dedicated Yoga & Gym Hall",
      "Dual Passenger Elevators & Ample Covered Parking",
      "Reticulated Gas Supply & 24-Hour Water Supply",
      "2–3 Balconies (2 BHK) & 3–4 Balconies (3 & 4 BHK)",
      "CCTV Surveillance & 24-Hour Security",
    ],
    brochureUrl: "/brochures/eminence-brochure.pdf",
    price: "Bookings Open • Pricing on Request",
  },
];

// ─── COMPLETED & DELIVERED LANDMARKS ─────────────────────────────────
export const COMPLETED_PROPERTIES: Property[] = [
  {
    id: "riviera",
    name: "Riviera by Onyx",
    tagline: "1, 2 & 3 BHK Premium Apartments in Mission Compound",
    category: "riverfront",
    projectPhase: "completed",
    status: "Completed",
    location: "Mission Compound (Behind Smart Bazaar), Udupi, Karnataka",
    mapQuery: "Mission Compound, Chitpady, Udupi, Karnataka",
    area: "715 – 1,560 sq.ft SBA",
    units: "1, 2 & 3 BHK Premium Apartments",
    totalUnits: "28 Residences",
    possession: "Completed • Delivered",
    landParcel: "Mission Compound • Stilt + 4 Residential Floors",
    reraId: "PRM/KA/RERA/1273/318/PR/261125/008279",
    reraUrl: "https://rera.karnataka.gov.in/",
    description:
      "Located in Udupi's serene Mission Compound neighborhood behind Smart Bazaar, Riviera is a completed 28-unit apartment landmark featuring 1, 2 & 3 BHK homes with up to 4 balconies, a signature top-floor Sports Arena, yoga & gym hall, and walking-distance access to Ajjarkad Park and TMA Pai Hospital.",
    image: "/assets/projects/riviera/elevation-day.jpg",
    gallery: [
      "/assets/projects/riviera/elevation-day.jpg",
      "/assets/projects/riviera/elevation-daylight-angle.jpg",
      "/assets/projects/riviera/elevation-twilight-reverse.jpg",
    ],
    floorPlanImage: "/assets/projects/riviera/floorplan-typical.jpg",
    floorPlans: [
      {
        title: "Typical Floor Plan (CAD)",
        subtitle: "Flats 1–7 per Floor • 1, 2 & 3 BHK (715 – 1,560 sq.ft SBA)",
        src: "/assets/projects/riviera/floorplan-typical.jpg",
      },
    ],
    unitPlans: [
      { unit: "Flat 1", config: "3 BHK Corner", sbaSqFt: "1,560 sq.ft", balconies: "3–4 Balconies" },
      { unit: "Flat 3", config: "3 BHK Residence", sbaSqFt: "1,469 sq.ft", balconies: "3–4 Balconies" },
      { unit: "Flat 7", config: "2 BHK Grand", sbaSqFt: "1,297 sq.ft", balconies: "2 Balconies" },
      { unit: "Flat 4", config: "2 BHK Spacious", sbaSqFt: "1,172 sq.ft", balconies: "2 Balconies" },
      { unit: "Flat 6", config: "2 BHK Classic", sbaSqFt: "1,133 sq.ft", balconies: "2 Balconies" },
      { unit: "Flat 2", config: "2 BHK Functional", sbaSqFt: "1,089 sq.ft", balconies: "2 Balconies" },
      { unit: "Flat 5", config: "1 BHK Suite", sbaSqFt: "715 sq.ft", balconies: "1 Balcony" },
    ],
    proximities: [
      { landmark: "CSI Jubilee Church & Basel Church", distance: "250 – 400 Mtrs", category: "Landmark" },
      { landmark: "Ajjarkad Park & SLVT Temple", distance: "500 Mtrs", category: "Landmark" },
      { landmark: "TMA Pai Hospital & Lombard Hospital", distance: "550 – 600 Mtrs", category: "Healthcare" },
      { landmark: "Smart Bazaar", distance: "650 Mtrs", category: "Transit & Retail" },
      { landmark: "Udupi City Bus Stand & Poorna Prajna College", distance: "1.0 – 1.3 Km", category: "Education" },
      { landmark: "Shri Krishna Temple", distance: "1.7 Km", category: "Landmark" },
      { landmark: "Udupi Railway Station", distance: "3.5 Km", category: "Transit & Retail" },
      { landmark: "KMC Hospital & MIT Manipal", distance: "7.0 – 7.1 Km", category: "Healthcare" },
    ],
    specifications: SHARED_APARTMENT_SPECS,
    approvedBanks: APPROVED_BANKING_PARTNERS,
    architect: "Prime Constructions, Udupi",
    legalAdvisor: "Vani Rao & Associates, Manipal",
    features: [
      "Top-Floor Sports Arena (Air Hockey, Pool, TT, Foosball, Trampoline, Mini Golf)",
      "Dedicated Yoga & Fitness Gym Hall",
      "Reticulated Gas Supply & 24-Hr Water",
      "Walking Distance to TMA Pai Hospital & Ajjarkad Park",
      "CREDAI Udupi Member Development",
    ],
    brochureUrl: "/brochures/riviera-brochure.pdf",
    price: "Completed Landmark",
  },
  {
    id: "sattva-1",
    name: "A.R. Sattva by Onyx",
    tagline: "Your Gateway to Tranquility — Near Sri Krishna Temple",
    category: "suite",
    projectPhase: "completed",
    status: "Completed",
    location: "Near Vidyodaya Public School (500m to Sri Krishna Temple), Udupi, Karnataka",
    mapQuery: "Vidyodaya Public School, Udupi, Karnataka",
    area: "1,072 – 1,555 sq.ft SBA",
    units: "2 & 3 BHK Tranquil Apartments",
    totalUnits: "24 Residences (Stilt + 4 Floors)",
    possession: "Completed • Delivered 2025",
    landParcel: "Udupi Temple Corridor • Stilt + 4 Floors (6 Units/Floor)",
    reraId: "Completed • Delivered",
    description:
      "A serene 24-unit completed apartment enclave just 500 meters from Udupi Sri Krishna Temple and Vidyodaya Public School. A.R. Sattva pairs Vaastu-compliant 2 & 3 BHK residences with minimum 2 balconies per flat, landscaped walking tracks, a badminton court, gym & yoga hall, and a community mini party hall.",
    image: "/assets/projects/sattva/elevation-1.jpg",
    gallery: [
      "/assets/projects/sattva/elevation-1.jpg",
      "/assets/projects/sattva/elevation-2.jpg",
    ],
    floorPlanImage: "/assets/projects/sattva/floorplan-typical.jpg",
    floorPlans: [
      {
        title: "Typical Floor Plan",
        subtitle: "6 Flats per Floor • 2 & 3 BHK (1,072 – 1,555 sq.ft SBA)",
        src: "/assets/projects/sattva/floorplan-typical.jpg",
      },
      {
        title: "3D Plans: Flat 1 (3 BHK) & Flat 2 (2 BHK)",
        subtitle: "Flat 1: 1,555 sq.ft • Flat 2: 1,205 sq.ft",
        src: "/assets/projects/sattva/unit-plans-1-2.jpg",
      },
      {
        title: "3D Plans: Flat 3 (2 BHK) & Flat 4 (2 BHK)",
        subtitle: "Flat 3: 1,260 sq.ft • Flat 4: 1,072 sq.ft",
        src: "/assets/projects/sattva/unit-plans-3-4.jpg",
      },
      {
        title: "3D Plans: Flat 5 (2 BHK) & Flat 6 (2 BHK)",
        subtitle: "Flat 5: 1,130 sq.ft • Flat 6: 1,137 sq.ft",
        src: "/assets/projects/sattva/unit-plans-5-6.jpg",
      },
    ],
    unitPlans: [
      {
        unit: "Flat 1",
        config: "3 BHK Grand",
        sbaSqFt: "1,555 sq.ft",
        balconies: "2+ Balconies",
        planImage: "/assets/projects/sattva/unit-plans-1-2.jpg",
      },
      {
        unit: "Flat 3",
        config: "2 BHK Spacious",
        sbaSqFt: "1,260 sq.ft",
        balconies: "2 Balconies",
        planImage: "/assets/projects/sattva/unit-plans-3-4.jpg",
      },
      {
        unit: "Flat 2",
        config: "2 BHK Classic",
        sbaSqFt: "1,205 sq.ft",
        balconies: "2 Balconies",
        planImage: "/assets/projects/sattva/unit-plans-1-2.jpg",
      },
      {
        unit: "Flat 6",
        config: "2 BHK Courtyard",
        sbaSqFt: "1,137 sq.ft",
        balconies: "2 Balconies",
        planImage: "/assets/projects/sattva/unit-plans-5-6.jpg",
      },
      {
        unit: "Flat 5",
        config: "2 BHK Urban",
        sbaSqFt: "1,130 sq.ft",
        balconies: "2 Balconies",
        planImage: "/assets/projects/sattva/unit-plans-5-6.jpg",
      },
      {
        unit: "Flat 4",
        config: "2 BHK Compact",
        sbaSqFt: "1,072 sq.ft",
        balconies: "2 Balconies",
        planImage: "/assets/projects/sattva/unit-plans-3-4.jpg",
      },
    ],
    proximities: [
      { landmark: "Vidyodaya Public School", distance: "300 Mtrs", category: "Education" },
      { landmark: "Udupi Sri Krishna Temple", distance: "500 Mtrs", category: "Landmark" },
      { landmark: "Udupi Central Bazaar & Markets", distance: "600 Mtrs", category: "Transit & Retail" },
      { landmark: "District Healthcare & City Hospital", distance: "1.2 Km", category: "Healthcare" },
      { landmark: "KMC & MIT Manipal", distance: "5.5 Km", category: "Education" },
    ],
    specifications: SATTVA_APARTMENT_SPECS,
    approvedBanks: APPROVED_BANKING_PARTNERS,
    features: [
      "Badminton Court, Garden & Landscaped Walking Tracks",
      "Gym / Yoga Hall, Children's Play Area & Citizen's Corner",
      "Mini Party Hall for Family & Festival Gatherings",
      "Minimum 2 Balconies in Every Apartment",
      "24-Hr Power Backup, Water Supply, STP & CCTV Cameras",
    ],
    brochureUrl: "/brochures/sattva-brochure.pdf",
    price: "Delivered Landmark",
  },
];

// ─── PRE-LAUNCH HORIZON DEVELOPMENTS ─────────────────────────────────
export const PRE_LAUNCH_PROPERTIES: Property[] = [
  {
    id: "aura",
    name: "Aura by Onyx",
    tagline: "Modern 1, 2 & 3 BHK Apartments in Kakkunje",
    category: "tower",
    projectPhase: "pre-launch",
    status: "Pre-Launch",
    location: "Kakkunje, Udupi, Karnataka",
    mapQuery: "Kakkunje, Udupi, Karnataka",
    area: "668 – 1,591 sq.ft SBA",
    units: "1, 2 & 3 BHK Contemporary Apartments",
    totalUnits: "48 Residences (4 Floors + Stilt Parking)",
    possession: "Launching Soon",
    landParcel: "Kakkunje • 53,152 sq.ft Total Built-Up (13,288 sq.ft × 4 Floors)",
    reraId: "Pre-Launch (Sanctioning)",
    description:
      "An upcoming 48-unit residential community in Kakkunje, Udupi designed around stilt-level parking, dual passenger lifts, and open-to-sky ventilation lightwells. Aura brings thoughtfully proportioned 1, 2 & 3 BHK homes (668 to 1,591 sq.ft SBA) crafted for natural cross-ventilation and coastal light.",
    image: "/assets/projects/aura/elevation-twilight.jpg",
    gallery: [
      "/assets/projects/aura/elevation-twilight.jpg",
      "/assets/projects/aura/elevation-day.jpg",
    ],
    floorPlanImage: "/assets/projects/aura/floorplan-typical.jpg",
    floorPlans: [
      {
        title: "Kakkunje Typical Floor Plan (CAD)",
        subtitle: "Flats 1–12 per Floor • 13,288 sq.ft × 4 Floors = 53,152 sq.ft",
        src: "/assets/projects/aura/floorplan-typical.jpg",
      },
    ],
    unitPlans: [
      { unit: "Flat 1", config: "3 BHK Corner", sbaSqFt: "1,591 sq.ft", balconies: "3 Balconies" },
      { unit: "Flat 2", config: "3 BHK North-East", sbaSqFt: "1,579 sq.ft", balconies: "3 Balconies" },
      { unit: "Flat 5", config: "2 BHK Grand", sbaSqFt: "1,116 sq.ft", balconies: "2 Balconies" },
      { unit: "Flat 4", config: "2 BHK Spacious", sbaSqFt: "1,115 sq.ft", balconies: "2 Balconies" },
      { unit: "Flat 6", config: "2 BHK Corner", sbaSqFt: "1,081 sq.ft", balconies: "2 Balconies" },
      { unit: "Flat 8", config: "2 BHK Courtyard", sbaSqFt: "1,059 sq.ft", balconies: "2 Balconies" },
      { unit: "Flat 9", config: "2 BHK West", sbaSqFt: "1,035 sq.ft", balconies: "2 Balconies" },
      { unit: "Flat 3", config: "2 BHK Classic", sbaSqFt: "1,027 sq.ft", balconies: "2 Balconies" },
      { unit: "Flat 10", config: "2 BHK Comfort", sbaSqFt: "1,026 sq.ft", balconies: "2 Balconies" },
      { unit: "Flat 11", config: "2 BHK Functional", sbaSqFt: "1,011 sq.ft", balconies: "2 Balconies" },
      { unit: "Flat 7", config: "2 BHK Smart", sbaSqFt: "980 sq.ft", balconies: "1 Balcony" },
      { unit: "Flat 12", config: "1 BHK Residence", sbaSqFt: "668 sq.ft", balconies: "1 Balcony" },
    ],
    specifications: SHARED_APARTMENT_SPECS,
    approvedBanks: APPROVED_BANKING_PARTNERS,
    architect: "Prime Constructions, Udupi",
    legalAdvisor: "Vani Rao & Associates, Manipal",
    features: [
      "48 Residences Across 4 Planned Floors + Stilt Floor Parking",
      "Dual Passenger Elevators (6'6\" × 6'6\") & Wide Corridors",
      "Open-to-Sky Ventilation Shafts for Cross-Breezes",
      "Flexible 1, 2 & 3 BHK Typologies from 668 to 1,591 sq.ft",
    ],
    brochureUrl: "/brochures/aura-floor-plan.pdf",
    price: "Pre-Launch Priority Registry",
  },
];

// Backward-compatible export alias for Completed / Sattva imports if any
export const SATTVA_PROPERTIES: Property[] = [...COMPLETED_PROPERTIES];

// ─── COMBINED PORTFOLIO (5 Real Onyx Developments) ───────────────────
export const ALL_PORTFOLIO: Property[] = [
  ...ACTIVE_PROPERTIES,
  ...COMPLETED_PROPERTIES,
  ...PRE_LAUNCH_PROPERTIES,
];

export const CURATED_MASTERPIECES: Property[] = [...ALL_PORTFOLIO];
export const PROPERTIES: Property[] = [...ALL_PORTFOLIO];

// ─── CURATED ARCHITECTURAL GALLERY PLATES ────────────────────────────
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-opulence-day",
    title: "Opulence — Sunset Facade & Sculpted Balconies",
    project: "Opulence by Onyx",
    projectId: "opulence",
    category: "Luxury Towers",
    location: "Kunjibettu, Udupi",
    src: "/assets/projects/opulence/elevation-day.jpg",
    aspect: "wide",
  },
  {
    id: "gal-opulence-night",
    title: "Opulence — Illuminated Front Elevation",
    project: "Opulence by Onyx",
    projectId: "opulence",
    category: "Luxury Towers",
    location: "Kunjibettu, Udupi",
    src: "/assets/projects/opulence/elevation-night-front.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-eminence-front",
    title: "Eminence — Architectural Night Symmetry",
    project: "Eminence by Onyx",
    projectId: "eminence",
    category: "Luxury Towers",
    location: "Gundibail–Kalsanka, Udupi",
    src: "/assets/projects/eminence/elevation-front.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-eminence-sunset",
    title: "Eminence — Golden Hour Corner Elevation",
    project: "Eminence by Onyx",
    projectId: "eminence",
    category: "Luxury Towers",
    location: "Gundibail–Kalsanka, Udupi",
    src: "/assets/projects/eminence/elevation-sunset-corner.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-eminence-night",
    title: "Eminence — Illuminated Corner & Courtyard Wall",
    project: "Eminence by Onyx",
    projectId: "eminence",
    category: "Luxury Towers",
    location: "Gundibail–Kalsanka, Udupi",
    src: "/assets/projects/eminence/elevation-night-corner.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-riviera-day",
    title: "Riviera — Mission Compound Warm Timber & Earth Facade",
    project: "Riviera by Onyx",
    projectId: "riviera",
    category: "Riverfront Residences",
    location: "Mission Compound, Udupi",
    src: "/assets/projects/riviera/elevation-day.jpg",
    aspect: "wide",
  },
  {
    id: "gal-riviera-angle",
    title: "Riviera — Cantilevered Verandah Bays",
    project: "Riviera by Onyx",
    projectId: "riviera",
    category: "Riverfront Residences",
    location: "Mission Compound, Udupi",
    src: "/assets/projects/riviera/elevation-daylight-angle.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-riviera-twilight",
    title: "Riviera — Dusk Lighting Study",
    project: "Riviera by Onyx",
    projectId: "riviera",
    category: "Riverfront Residences",
    location: "Mission Compound, Udupi",
    src: "/assets/projects/riviera/elevation-twilight-reverse.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-sattva-1",
    title: "A.R. Sattva — Brick & Graphite Heritage Exterior",
    project: "A.R. Sattva by Onyx",
    projectId: "sattva-1",
    category: "Signature Suites",
    location: "Near Vidyodaya School, Udupi",
    src: "/assets/projects/sattva/elevation-1.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-sattva-2",
    title: "A.R. Sattva — East Courtyard Elevation",
    project: "A.R. Sattva by Onyx",
    projectId: "sattva-1",
    category: "Signature Suites",
    location: "Near Vidyodaya School, Udupi",
    src: "/assets/projects/sattva/elevation-2.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-aura-twilight",
    title: "Aura — Pre-Launch Twilight Facade",
    project: "Aura by Onyx",
    projectId: "aura",
    category: "Luxury Towers",
    location: "Kakkunje, Udupi",
    src: "/assets/projects/aura/elevation-twilight.jpg",
    aspect: "wide",
  },
  {
    id: "gal-aura-day",
    title: "Aura — Daylight Timber Louver & Stone Cladding",
    project: "Aura by Onyx",
    projectId: "aura",
    category: "Luxury Towers",
    location: "Kakkunje, Udupi",
    src: "/assets/projects/aura/elevation-day.jpg",
    aspect: "landscape",
  },
];

// ─── VERIFIED CLIENT TESTIMONIALS ────────────────────────────────────
export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    name: "Deepa A",
    tenure: "Opulence Enclave • Homeowner (3 Yrs)",
    headline: "End-to-end execution from construction to bank loan processing",
    quote:
      "The firm helps with the complete process including bank loan processing, registration, and paperwork. Hassle-free experience, very reliable execution with great taste and quality. Best in Udupi & Mangalore.",
  },
  {
    name: "Anupama Harihar",
    tenure: "Riviera Residences • Homeowner (2 Yrs)",
    headline: "Integrity, transparency, and consistent communication",
    quote:
      "Their team is highly professional, responsive, and knowledgeable. They guided us through every step, ensuring a smooth and efficient handover.",
  },
  {
    name: "Raghav",
    tenure: "A.R. Sattva • First-Time Homeowner",
    headline: "Purchaser-friendly experience led by Mr. Harish Bhat",
    quote:
      "If you are looking in and around Udupi, Onyx Assets is the right choice. Thank you to Mr. Harish Bhat for all the extended support in realizing my first home.",
  },
  {
    name: "Gururaj S",
    tenure: "Manipal Corridor • Portfolio Investor",
    headline: "Landmark residential locations across Udupi and Manipal",
    quote:
      "Onyx Assets LLP delivers high-class construction quality in amazing localities with dedicated, knowledgeable staff. Strongly recommended for Udupi real estate.",
  },
  {
    name: "Navyashri Rao",
    tenure: "Udupi Enclave • Homeowner",
    headline: "Patience, personal guidance, and relationship beyond business",
    quote:
      "Highly satisfied with our project and grateful to Harish Bhat sir for his patient guidance and support throughout the journey.",
  },
  {
    name: "Krishnaraja",
    tenure: "Signature Towers • Homeowner (3 Yrs)",
    headline: "Punctual delivery and relationship-driven craftsmanship",
    quote:
      "A trusted name for quality construction in Udupi. Professional, punctual, and genuine value delivered on commitment.",
  },
];

// ─── COMPANY STATS ───────────────────────────────────────────────────
export const COMPANY_STATS = [
  { value: "30+", label: "Years Combined Mastery", sub: "Architects & Builders" },
  { value: "50+", label: "Completed Villas", sub: "Delivered Across Coastal Karnataka" },
  { value: "05", label: "Signature Apartment Projects", sub: "Completed, Ongoing & Pre-Launch" },
  { value: "100%", label: "Structural Trust", sub: "Certified RERA Compliance" },
];

export const PILLARS = [
  {
    number: "01",
    title: "Promise, Deliver, Exceed",
    tagline: "Realistic commitments fulfilled openly.",
    description:
      "We do not make promises we cannot keep. Every milestone is communicated transparently across structural pouring, K-RERA filings, and handover.",
  },
  {
    number: "02",
    title: "Quality Craftsmanship",
    tagline: "Every finish engineered to last generations.",
    description:
      "Teakwood doors, UPVC French windows, Hindware/Jaquar fixtures, and rigorous structural testing ensure lasting coastal resilience.",
  },
  {
    number: "03",
    title: "Clear Communication",
    tagline: "Total clarity from booking to registration.",
    description:
      "Dedicated guidance across SBI, HDFC, Canara, ICICI & Union Bank home loan processing, registration, and legal paperwork.",
  },
  {
    number: "04",
    title: "Sustainable Craftsmanship",
    tagline: "Eco-conscious materials built for longevity.",
    description:
      "Reticulated gas infrastructure, deep rainwater harvesting tanks, and cross-ventilated floor plans lower long-term maintenance.",
  },
];

// ─── FUTURE LAUNCHES (Aura by Onyx & Aurora by Onyx) ──────────────────
export interface UpcomingConcept {
  id: string;
  name: string;
  tagline: string;
  category: "Luxury Towers" | "Riverfront Residences" | "Signature Suites";
  location: string;
  horizon: string;
  status: "Future Launch" | "Pre-Launch";
  description: string;
  image: string;
  highlights: string[];
}

export const UPCOMING_CONCEPTS: UpcomingConcept[] = [
  {
    id: "aura",
    name: "Aura by Onyx",
    tagline: "Modern 1, 2 & 3 BHK Apartments in Kakkunje",
    category: "Luxury Towers",
    location: "Kakkunje, Udupi",
    horizon: "Future Launch • 48 Units",
    status: "Pre-Launch",
    description:
      "An upcoming 48-residence development featuring 1, 2 & 3 BHK layouts (668 – 1,591 sq.ft SBA), dedicated stilt parking, dual lifts, and cross-ventilated open-to-sky lightwells.",
    image: "/assets/projects/aura/elevation-twilight.jpg",
    highlights: ["48 Residences (4 Floors + Stilt)", "1, 2 & 3 BHK (668 – 1,591 sq.ft)", "Kakkunje Prime Location"],
  },
  {
    id: "aurora",
    name: "Aurora by Onyx",
    tagline: "Upcoming Coastal Residential Landmark in Udupi",
    category: "Signature Suites",
    location: "Udupi Coastal Corridor",
    horizon: "Future Launch • Register Interest",
    status: "Future Launch",
    description:
      "An upcoming Onyx Assets LLP residential development currently in master-plan preparation. Register for early updates, floor plan releases, and priority pre-launch allocation.",
    image: "/assets/projects/aura/elevation-day.jpg",
    highlights: ["Future Launch Pipeline", "Early Priority Registry Open", "Udupi Coastal Belt"],
  },
];
