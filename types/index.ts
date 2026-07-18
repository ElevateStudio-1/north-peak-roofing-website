export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  imageAlt: string;
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BeforeAfterProject {
  id: string;
  title: string;
  location: string;
  beforeImage: string;
  afterImage: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface CompanyStat {
  value: number;
  suffix: string;
  label: string;
}

export interface QuoteFormData {
  name: string;
  phone: string;
  email: string;
  address: string;
  serviceType: string;
  message: string;
}

export interface ServiceOfferingFaq {
  question: string;
  answer: string;
}

export type ServiceIdealFor = "Residential" | "Commercial" | "Both";

export interface ServiceOffering {
  id: string;
  title: string;
  /** Short overview for scannability */
  summary: string;
  /** What the service includes */
  description: string;
  /** Situations when a homeowner/business should consider it */
  whenNeeded: string;
  /** Long-term benefits */
  benefits: string[];
  /** Systems, materials, or techniques commonly used */
  materials: string;
  /** Chip labels for materials & systems */
  materialTags: string[];
  /** Compact lifespan statement */
  lifespan: string;
  /** Compact warranty statement */
  warranty: string;
  /** Ideal property type */
  idealFor: ServiceIdealFor;
  /** Optional service-specific FAQs */
  faqs?: ServiceOfferingFaq[];
  /** Lifespan, durability, efficiency, maintenance notes */
  performance: string[];
  /** Natural trust/qualification statement */
  trustNote: string;
  icon: string;
  image: string;
  imageAlt: string;
  /** Dedicated service page path */
  href: string;
}

export interface RoofingSystem {
  id: string;
  title: string;
  description: string;
  advantages: string[];
  idealFor: string;
  image: string;
  imageAlt: string;
}

export interface FeatureCard {
  title: string;
  description: string;
  icon: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  location: string;
  roofType: string;
  summary: string;
  image: string;
  imageAlt: string;
  href: string;
}
