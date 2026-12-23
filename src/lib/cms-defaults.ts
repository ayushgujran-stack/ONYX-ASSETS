import {
  COMPANY_STATS,
  PILLARS,
  UPCOMING_CONCEPTS,
  type UpcomingConcept,
} from "@/data/properties";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CompanyStatItem {
  value: string;
  label: string;
  sub: string;
}

export interface PillarItem {
  number: string;
  title: string;
  tagline: string;
  description: string;
}

export interface SiteContactSettings {
  whatsappPhone: string;
  whatsappGreeting: string;
  officePhone: string;
  officeEmail: string;
  officeAddress: string;
}

export interface SiteSettingsData {
  stats: CompanyStatItem[];
  pillars: PillarItem[];
  upcomingConcepts: UpcomingConcept[];
  faqs: FaqItem[];
  contact: SiteContactSettings;
}

export const DEFAULT_FAQS: FaqItem[] = [
  {
    question: "What types of residences are available across Onyx Assets?",
    answer:
      "We offer a diverse portfolio of luxury residential formats: from newly launched high-rise luxury apartment towers at Opulence by Onyx (Kunjibettu) and riverfront residences at Riviera by Onyx (Mission Compound), to our signature completed suites at A.R. Sattva and monumental sky towers across prime Udupi and Manipal.",
  },
  {
    question: "Where are the flagship projects situated in Udupi?",
    answer:
      "Opulence by Onyx is centrally located in Kunjibettu, offering seamless proximity to central Udupi and Manipal. Riviera by Onyx sits gracefully in Mission Compound along serene water corridors. Our signature residential towers and waterfront suites are situated across prime urban and coastal corridors of Udupi and Manipal.",
  },
  {
    question: "What engineering standards and certifications does Onyx adhere to?",
    answer:
      "With over 30 years of combined structural engineering experience, all Onyx residences are engineered with seismic-resistant RCC frames, strict soil stratum load calibrations, advanced waterproofing membranes, and full RERA compliance.",
  },
  {
    question: "How can I obtain the official floor plans and downloadable brochures?",
    answer:
      "Direct architectural brochures for Opulence and Riviera are available for instant download on this site. You may also schedule a private consultation or request bespoke apartment floor plans and duplex penthouses directly through our advisory desk.",
  },
  {
    question: "What wellness and lifestyle amenities are provided?",
    answer:
      "Depending on the development, amenities include temperature-controlled rooftop pools, sky lounges with panoramic sunset views, high-speed automated elevators, fitness pavilions, landscaped podium gardens, and dedicated EV charging stations.",
  },
];

export const DEFAULT_CONTACT_SETTINGS: SiteContactSettings = {
  whatsappPhone: "919113925641",
  whatsappGreeting:
    "Hello Onyx Assets LLP, I would like to schedule a private viewing / receive specifications for your project.",
  officePhone: "+91 91139 25641 / +91 91139 24480",
  officeEmail: "onyxassets@outlook.com",
  officeAddress:
    "5-31(3), Vyavahar Pearl, Alevoor, Udupi, Karnataka, India 574118",
};

export const DEFAULT_SITE_SETTINGS: SiteSettingsData = {
  stats: COMPANY_STATS,
  pillars: PILLARS,
  upcomingConcepts: UPCOMING_CONCEPTS,
  faqs: DEFAULT_FAQS,
  contact: DEFAULT_CONTACT_SETTINGS,
};
