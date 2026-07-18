import type {
  BeforeAfterProject,
  CompanyStat,
  FAQItem,
  FeaturedProject,
  FeatureCard,
  NavLink,
  ProcessStep,
  Review,
  RoofingSystem,
  Service,
  ServiceOffering,
  WhyChooseUsItem,
} from "@/types";
import { ROOF_IMAGES } from "./images";

/* ─────────────────────────────────────────────────────────────────
   SITE CONFIGURATION
   Edit this file to rebrand for any contractor client.
   ───────────────────────────────────────────────────────────────── */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://supremeroofing.com";

export const COMPANY = {
  name: "Supreme Roofing",
  tagline: "Craftsmanship Above the Cloud Line",
  description:
    "Supreme Roofing is a premium residential and commercial roofing company serving the Denver metro and Front Range. Founded in 2009, we combine architectural precision, drone-assisted inspections, and white-glove project management to protect homes that deserve more than ordinary.",
  phone: "303-555-0198",
  phoneHref: "tel:+13035550198",
  email: "hello@supremeroofing.com",
  address: {
    street: "1842 Summit Ridge Drive",
    city: "Denver",
    state: "CO",
    zip: "80202",
    full: "1842 Summit Ridge Drive, Denver, CO 80202",
  },
  serviceArea: "Denver Metro · Boulder · Fort Collins · Colorado Springs",
  license: "Colorado Roofing Contractor License #CRC-44821",
  hours: "Mon–Sat 7:00 AM – 6:00 PM · 24/7 Emergency Response",
  founded: 2009,
  social: {
    instagram: "https://instagram.com/supremeroofing",
    facebook: "https://facebook.com/supremeroofing",
    linkedin: "https://linkedin.com/company/supremeroofing",
  },
  googleMapsUrl: "https://maps.google.com/?q=Supreme+Roofing+Denver",
  googleReviewUrl: "https://g.page/r/supremeroofing/review",
} as const;

export const CTAS = {
  primary: { label: "Get a Free Estimate", href: "/#quote" },
  secondary: { label: "View Our Work", href: "/#gallery" },
  phone: { label: "Call Now", href: COMPANY.phoneHref },
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Our Work", href: "/#gallery" },
  { label: "Reviews", href: "/#reviews" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#quote" },
];

export const FOOTER_LINKS: NavLink[] = [
  { label: "Services", href: "/#services" },
  { label: "Why Choose Us", href: "/#why-us" },
  { label: "Our Process", href: "/#process" },
  { label: "Project Gallery", href: "/#gallery" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Free Estimate", href: "/#quote" },
];

export const METADATA_KEYWORDS = [
  "premium roofing Denver",
  "luxury roof replacement Colorado",
  "residential roofing contractor",
  "commercial roofing Denver",
  "storm damage roof repair",
  "metal roofing Colorado",
  "Supreme Roofing",
];


export const HERO = {
  eyebrow: "LUXURY RESIDENTIAL & COMMERCIAL ROOFING",
  headlineLines: ["Protecting", "What Matters", "Most."],
  subheadline:
    "Premium roofing crafted with uncompromising precision, exceptional materials, and built to protect your home for decades. Every project is completed with meticulous attention to detail, lasting performance, and complete peace of mind.",
  primaryCta: CTAS.primary,
  secondaryCta: CTAS.secondary,
  trustItems: [
    { value: "★★★★★ 4.9", label: "Google Rating" },
    { value: "2,400+", label: "Roofs Completed" },
    { value: "15+", label: "Years Experience" },
    { value: "Fully Licensed & Insured", label: "Colorado Certified" },
  ],
  scrollTarget: "#trusted",
  scrollLabel: "Scroll to explore",
  backgroundImage: ROOF_IMAGES.hero,
  backgroundVideo: "",
  backgroundAlt:
    "Professional roofers installing architectural asphalt shingles on a steep residential roof",
} as const;

export const TRUST_SECTION = {
  id: "trusted",
  eyebrow: "Trusted by Homeowners",
  title: "Colorado's Most Referenced Premium Roofer",
  description:
    "Homeowners, architects, and property managers across the Front Range choose Supreme Roofing for precision craftsmanship and an experience that feels nothing like ordinary contracting.",
  stats: [
    { value: 2400, suffix: "+", label: "Roofs Completed" },
    { value: 4.9, suffix: "", label: "Google Rating" },
    { value: 98, suffix: "%", label: "Referral Rate" },
    { value: 17, suffix: "", label: "Years of Excellence" },
  ] satisfies CompanyStat[],
  logos: [
    "Denver Home & Design",
    "Front Range Living",
    "Colorado Architect Quarterly",
    "Luxury Home Colorado",
    "Mountain Estate Journal",
  ],
} as const;

export const SERVICES_SECTION = {
  id: "services",
  eyebrow: "Our Services",
  title: "Roofing Solutions Engineered to Last",
  description:
    "Every service is delivered with the same white-glove standard — from initial drone inspection through final walkthrough and lifetime workmanship support.",
  items: [
    {
      id: "replacement",
      title: "Architectural Roof Replacement",
      description:
        "Full tear-off and precision installation of designer shingles, slate, and composite systems tailored to your home's architecture.",
      icon: "home",
      image: ROOF_IMAGES.services.replacement,
      imageAlt:
        "Roofer finishing installation on a new architectural asphalt shingle roof",
    },
    {
      id: "metal",
      title: "Premium Metal Roofing",
      description:
        "Standing seam and concealed-fastener metal systems with superior longevity, energy efficiency, and striking curb appeal.",
      icon: "layers",
      image: ROOF_IMAGES.services.metal,
      imageAlt: "Premium standing seam metal roof against a clear blue sky",
    },
    {
      id: "storm",
      title: "Storm Damage Restoration",
      description:
        "Emergency tarping, insurance documentation, and complete restoration with minimal disruption to your household.",
      icon: "cloud-rain",
      image: ROOF_IMAGES.services.storm,
      imageAlt:
        "Damaged residential roof with missing and displaced tiles after storm weather",
    },
    {
      id: "commercial",
      title: "Commercial Roofing",
      description:
        "Low-slope, TPO, and modified bitumen systems for boutique commercial properties and multi-family residences.",
      icon: "building",
      image: ROOF_IMAGES.services.commercial,
      imageAlt: "Modern commercial metal roofing panels with clean seam lines",
    },
    {
      id: "inspection",
      title: "Drone Inspections & Maintenance",
      description:
        "High-resolution aerial assessments and proactive maintenance plans that catch issues before they become costly repairs.",
      icon: "scan",
      image: ROOF_IMAGES.services.inspection,
      imageAlt:
        "Roofing technicians inspecting and measuring asphalt shingles on a steep roof",
    },
    {
      id: "gutters",
      title: "Gutters & Ventilation",
      description:
        "Seamless gutter integration, ridge vent optimization, and attic airflow engineering for maximum roof lifespan.",
      icon: "wind",
      image: ROOF_IMAGES.services.gutters,
      imageAlt:
        "Close-up of a technician fastening metal roofing hardware with precision tools",
    },
  ] satisfies Service[],
} as const;

export const WHY_US_SECTION = {
  id: "why-us",
  eyebrow: "Why Choose Us",
  title: "The Standard Others Promise. We Deliver.",
  description:
    "Supreme Roofing was founded on a simple belief: your roof deserves the same design obsession as the rest of your home.",
  image: ROOF_IMAGES.whyUs,
  imageAlt: "Supreme Roofing crew installing premium architectural shingles on a residential roof",
  items: [
    {
      title: "Drone-Guided Precision",
      description:
        "Every project begins with aerial thermal imaging and millimeter-accurate measurements — eliminating surprises and change orders.",
    },
    {
      title: "Master Craftsmen Only",
      description:
        "Our install crews average 12+ years of experience. No day laborers. No shortcuts. Every nail placed with intention.",
    },
    {
      title: "Concierge Project Management",
      description:
        "A dedicated project manager coordinates permits, material delivery, daily cleanup, and final inspection on your schedule.",
    },
    {
      title: "Industry-Leading Warranties",
      description:
        "25-year workmanship warranty paired with manufacturer lifetime material coverage on select architectural systems.",
    },
  ] satisfies WhyChooseUsItem[],
} as const;

export const PROCESS_SECTION = {
  id: "process",
  eyebrow: "Our Process",
  title: "Five Steps to a Roof You'll Never Worry About",
  description:
    "Transparent, structured, and designed around your peace of mind from first call to final sign-off.",
  steps: [
    {
      step: 1,
      title: "Complimentary Assessment",
      description:
        "On-site or drone inspection with a detailed condition report, photo documentation, and honest recommendations.",
    },
    {
      step: 2,
      title: "Custom Proposal",
      description:
        "Material samples, 3D visualizations, and a line-item proposal with zero hidden fees or pressure tactics.",
    },
    {
      step: 3,
      title: "Precision Installation",
      description:
        "Certified crews install with daily progress updates, spotless job sites, and full property protection.",
    },
    {
      step: 4,
      title: "Quality Inspection",
      description:
        "Multi-point inspection, drone verification, and a walkthrough where we explain every detail of your new roof.",
    },
    {
      step: 5,
      title: "Lifetime Support",
      description:
        "Registered warranty, annual check-in reminders, and priority response for any future questions or concerns.",
    },
  ] satisfies ProcessStep[],
} as const;

export const GALLERY_SECTION = {
  id: "gallery",
  eyebrow: "Before & After",
  title: "Transformations That Speak for Themselves",
  description:
    "A selection of recent projects across the Denver metro — each completed with architectural-grade materials and meticulous detail.",
  projects: [
    {
      id: "cherry-hills",
      title: "Cherry Hills Estate",
      location: "Cherry Hills Village, CO",
      beforeImage: ROOF_IMAGES.gallery.cherryBefore,
      afterImage: ROOF_IMAGES.gallery.cherryAfter,
      description:
        "Complete architectural shingle replacement with copper flashing and custom ridge detailing.",
    },
    {
      id: "boulder-modern",
      title: "Boulder Modern Residence",
      location: "Boulder, CO",
      beforeImage: ROOF_IMAGES.gallery.boulderBefore,
      afterImage: ROOF_IMAGES.gallery.boulderAfter,
      description:
        "Standing seam metal roof conversion with integrated snow retention and enhanced attic ventilation.",
    },
    {
      id: "wash-park",
      title: "Wash Park Classic",
      location: "Denver, CO",
      beforeImage: ROOF_IMAGES.gallery.washBefore,
      afterImage: ROOF_IMAGES.gallery.washAfter,
      description:
        "Storm damage restoration with designer slate-profile shingles matching historic neighborhood character.",
    },
    {
      id: "highlands",
      title: "Highlands Contemporary",
      location: "Denver, CO",
      beforeImage: ROOF_IMAGES.gallery.highlandsBefore,
      afterImage: ROOF_IMAGES.gallery.highlandsAfter,
      description:
        "Flat roof TPO system with custom parapet caps and seamless gutter integration.",
    },
  ] satisfies BeforeAfterProject[],
} as const;

export const REVIEWS_SECTION = {
  id: "reviews",
  eyebrow: "Client Testimonials",
  title: "What Our Homeowners Say",
  description:
    "Over 300 five-star Google reviews from homeowners who expected ordinary — and received extraordinary.",
  aggregateRating: 4.9,
  totalReviews: 312,
  items: [
    {
      id: "r1",
      name: "Sarah & Michael Chen",
      location: "Cherry Hills Village, CO",
      rating: 5,
      text: "Supreme Roofing replaced our entire roof in four days with zero mess left behind. The project manager sent daily photo updates, and the final drone inspection gave us complete confidence. Worth every penny.",
      date: "March 2026",
    },
    {
      id: "r2",
      name: "David Whitmore",
      location: "Boulder, CO",
      rating: 5,
      text: "After hail damage, they handled our insurance claim documentation flawlessly. The metal roof they installed looks stunning and our energy bills dropped noticeably. True professionals.",
      date: "January 2026",
    },
    {
      id: "r3",
      name: "Jennifer Alvarez",
      location: "Denver, CO",
      rating: 5,
      text: "We interviewed five roofers. Supreme was the only company that brought material samples, explained ventilation science, and never pressured us. The craftsmanship is museum-quality.",
      date: "November 2025",
    },
    {
      id: "r4",
      name: "Robert & Elaine Park",
      location: "Fort Collins, CO",
      rating: 5,
      text: "Our 1920s home needed a roof that matched its character. Supreme sourced custom slate-profile shingles and the result is breathtaking. Neighbors stop to compliment it.",
      date: "September 2025",
    },
    {
      id: "r5",
      name: "Amanda Torres",
      location: "Greenwood Village, CO",
      rating: 5,
      text: "Emergency leak on a Sunday — they had a crew tarping within two hours and the full repair completed by Wednesday. Responsive, transparent pricing, and impeccable work.",
      date: "July 2025",
    },
    {
      id: "r6",
      name: "James Holloway",
      location: "Denver, CO",
      rating: 5,
      text: "The drone inspection alone was worth the consultation. They found issues three other companies missed. Installation was quiet, clean, and finished ahead of schedule.",
      date: "May 2025",
    },
  ] satisfies Review[],
} as const;

export const FAQ_SECTION = {
  id: "faq",
  eyebrow: "FAQ",
  title: "Questions Homeowners Ask Us",
  description:
    "Clear answers from our team — no jargon, no runaround.",
  items: [
    {
      question: "How long does a typical roof replacement take?",
      answer:
        "Most residential replacements are completed in 2–5 days depending on size, material, and weather. We provide a detailed timeline in your proposal and send daily progress updates throughout the project.",
    },
    {
      question: "Do you help with insurance claims?",
      answer:
        "Yes. Our team documents storm damage with drone photography, meets adjusters on-site when needed, and ensures your claim reflects the full scope of necessary repairs. We handle the paperwork so you don't have to.",
    },
    {
      question: "What roofing materials do you install?",
      answer:
        "We install architectural asphalt shingles, standing seam metal, composite slate, TPO, modified bitumen, and specialty designer systems. We'll recommend the best option for your home's architecture, climate exposure, and budget.",
    },
    {
      question: "Are you licensed and insured?",
      answer:
        "Absolutely. Supreme Roofing holds Colorado Roofing Contractor License #CRC-44821 with full general liability and workers' compensation coverage. Certificates of insurance are provided upon request.",
    },
    {
      question: "What warranties do you offer?",
      answer:
        "Every installation includes our 25-year workmanship warranty plus manufacturer material warranties ranging from 30 years to lifetime, depending on the system selected. All warranties are registered and documented at project close.",
    },
    {
      question: "How much does a new roof cost in Denver?",
      answer:
        "Premium roof replacements typically range from $15,000 to $45,000+ depending on square footage, pitch, material, and structural requirements. We provide detailed, line-item proposals after a complimentary inspection — never a ballpark over the phone.",
    },
    {
      question: "Do you offer financing?",
      answer:
        "Yes. We partner with trusted lenders to offer flexible monthly payment plans including 0% interest options for qualified homeowners. Ask your project manager for current programs during your consultation.",
    },
    {
      question: "What areas do you serve?",
      answer:
        "We serve the entire Denver metro, Boulder, Fort Collins, Colorado Springs, and surrounding Front Range communities. Contact us to confirm availability for your specific location.",
    },
  ] satisfies FAQItem[],
} as const;

export const CONTACT_SECTION = {
  id: "quote",
  eyebrow: "Free Estimate",
  title: "Begin Your Project Today",
  description:
    "Tell us about your home and a Supreme Roofing specialist will respond within one business hour with next steps.",
  serviceOptions: [
    "Roof Replacement",
    "Metal Roofing",
    "Storm Damage Repair",
    "Commercial Roofing",
    "Inspection & Maintenance",
    "Other",
  ],
  successMessage:
    "Thank you. A Supreme Roofing specialist will contact you within one business hour.",
} as const;

export const FOOTER_SECTION = {
  tagline: "Protecting what matters most — one roof at a time.",
  disclaimer:
    "Demo portfolio project. Supreme Roofing is a fictional brand for design demonstration purposes.",
} as const;

/* ─────────────────────────────────────────────────────────────────
   SERVICES PAGE
   ───────────────────────────────────────────────────────────────── */

export const SERVICES_PAGE = {
  metadata: {
    title: "Premium Roofing Services in Denver",
    description:
      "Explore Supreme Roofing's residential and commercial roofing services — roof replacement, metal roofing, storm restoration, inspections, and more. Premium materials, certified installation, and free estimates across the Denver metro.",
    path: "/services",
  },

  hero: {
    eyebrow: "Luxury Residential & Commercial Roofing",
    headline: "Protect What Matters Most",
    subheadline:
      "Supreme Roofing specializes in residential and commercial roofing solutions across the Denver metro and Front Range. We pair premium materials with expert craftsmanship so every installation delivers lasting protection, refined curb appeal, and complete peace of mind.",
    primaryCta: { label: "Get a Free Estimate", href: "/#quote" },
    secondaryCta: { label: "View Our Projects", href: "/#gallery" },
    scrollTarget: "#philosophy",
    scrollLabel: "Explore our services",
    backgroundImage: ROOF_IMAGES.servicesPage.hero,
    backgroundAlt:
      "Professional roofers installing architectural asphalt shingles on a steep residential roof",
  },

  intro: {
    id: "philosophy",
    eyebrow: "Our Philosophy",
    title: "Craftsmanship That Outlasts Trends",
    description:
      "A roof is the most consequential investment in your home's envelope. We approach every project as licensed, insured professionals — specifying premium materials, installing with master-level craftsmanship, and backing our work with manufacturer warranties and a 25-year workmanship guarantee.",
    pillars: [
      {
        title: "Uncompromising Quality",
        description:
          "From underlayment to ridge line, every component is selected for Colorado's climate — hail, freeze-thaw cycles, high UV, and heavy snow loads.",
      },
      {
        title: "Master Craftsmanship",
        description:
          "Our install crews average 12+ years of experience. Precision flashing, clean valleys, and meticulous detailing are non-negotiable — never shortcuts.",
      },
      {
        title: "Premium Materials",
        description:
          "Architectural shingles, standing seam metal, TPO, EPDM, and specialty systems from manufacturers whose warranties match our workmanship commitment.",
      },
      {
        title: "Clear Ownership Experience",
        description:
          "Complimentary inspections, transparent proposals, financing options for qualified homeowners, and spotless job sites from first visit to final walkthrough.",
      },
    ],
  },

  offerings: {
    id: "service-offerings",
    eyebrow: "Our Services",
    title: "Roofing Expertise for Every Stage of Protection",
    description:
      "Scan our services, then open any detail panel to explore recommendations, materials, warranties, and next steps — without leaving the page.",
    items: [
      {
        id: "roof-replacement",
        title: "Roof Replacement",
        summary:
          "Full-system tear-off and precision installation built for decades of Colorado weather.",
        description:
          "A complete roof replacement removes aged materials down to the deck, addresses structural concerns, and installs a new system with upgraded underlayment, flashing, ventilation, and finishing details. We manage permits, protection of your property, and daily cleanup so the process feels controlled from start to finish.",
        whenNeeded:
          "Consider replacement when your roof is approaching 15–25+ years of age, shows widespread granule loss or curling, has recurring leaks, or has sustained storm damage beyond cost-effective repair.",
        benefits: [
          "Restores full weatherproofing and curb appeal in one project",
          "Improves attic ventilation and energy performance",
          "Resets manufacturer warranty eligibility on a new system",
          "Increases resale confidence with documented craftsmanship",
        ],
        materials:
          "Architectural asphalt shingles, standing seam metal, composite tile, and premium underlayment systems with ice-and-water shield in critical valleys and eaves.",
        performance: [
          "Typical service life: 25–50+ years depending on system",
          "Engineered for hail, wind, snow load, and high-altitude UV",
          "Low ongoing maintenance with proper ventilation",
        ],
        trustNote:
          "Installed by licensed Colorado crews and backed by manufacturer material warranties plus our 25-year workmanship guarantee.",
        materialTags: ["Architectural Shingles","Standing Seam Metal","Composite Tile","Ice & Water Shield"],
        lifespan: "25–50+ years depending on system selected",
        warranty: "Manufacturer material warranties + 25-year workmanship guarantee",
        idealFor: "Both",
        faqs: [{"question":"How long does a full roof replacement take?","answer":"Most residential replacements are completed in 2–5 days depending on size, pitch, material, and weather. Your proposal includes a project-specific timeline."},{"question":"Do I need a full tear-off?","answer":"In most Colorado cases, yes — removing old layers allows us to inspect the deck and install a correctly ventilated, warrantied system."}],
        icon: "home",
        image: ROOF_IMAGES.servicesPage.offerings.replacement,
        imageAlt:
          "Newly completed architectural asphalt shingle roof after professional replacement",
        href: "/services/roof-replacement",
      },
      {
        id: "roof-repair",
        title: "Roof Repair",
        summary:
          "Targeted diagnosis and lasting repairs that stop leaks without unnecessary full replacement.",
        description:
          "Our repair service isolates the true source of moisture intrusion — flashing failures, punctures, failed seals, or localized storm damage — then restores those areas with matching materials and proper detailing so the repair lasts.",
        whenNeeded:
          "Ideal when you notice active leaks, ceiling stains, missing shingles, damaged flashing, or isolated storm impacts while the rest of the roof remains structurally sound.",
        benefits: [
          "Stops water intrusion before interior damage spreads",
          "Extends the useful life of an otherwise healthy roof",
          "Avoids premature full-replacement costs",
          "Documents conditions for future maintenance planning",
        ],
        materials:
          "Matched shingles or membrane patches, specialty sealants, replacement flashing, ridge vents, and ice-and-water membrane where required.",
        performance: [
          "Repairs designed for lasting watertight integrity",
          "Photo-documented before-and-after conditions",
          "Honest recommendation if replacement is the wiser path",
        ],
        trustNote:
          "Every repair begins with a complimentary inspection so you understand the problem, the fix, and the investment before work begins.",
        materialTags: ["Matched Shingles","Flashing","Sealants","Ice & Water Membrane"],
        lifespan: "Extends the useful life of an otherwise sound roof",
        warranty: "Workmanship coverage on completed repairs + complimentary inspection",
        idealFor: "Both",
        faqs: [{"question":"Can a repair fix a recurring leak?","answer":"Often yes, if the source is localized. If damage is widespread, we will recommend replacement instead of temporary fixes."}],
        icon: "wrench",
        image: ROOF_IMAGES.servicesPage.offerings.repair,
        imageAlt:
          "Roofer inspecting and repairing asphalt shingles with safety harness",
        href: "/services/roof-repair",
      },
      {
        id: "metal-roofing",
        title: "Metal Roofing",
        summary:
          "Standing seam and concealed-fastener systems for longevity, efficiency, and architectural presence.",
        description:
          "Premium metal roofing delivers exceptional lifespan, superior snow shedding, and a refined silhouette. We specify panel profiles, finishes, and snow-retention systems for Colorado winters and your home's architecture.",
        whenNeeded:
          "Choose metal when you want a 40–70 year roof, stronger fire resistance, lower long-term maintenance, or a contemporary mountain-modern aesthetic.",
        benefits: [
          "Decades of service life with minimal upkeep",
          "Excellent snow shedding and wind performance",
          "Reflective finishes that support energy efficiency",
          "Distinctive curb appeal that elevates property value",
        ],
        materials:
          "Standing seam and concealed-fastener panels in steel or aluminum, cool-roof coatings, synthetic underlayment, and integrated snow guards.",
        performance: [
          "Potential lifespan: 40–70+ years with proper installation",
          "Class A fire ratings available on many systems",
          "Highly recyclable and low-maintenance over decades",
        ],
        trustNote:
          "Manufacturer-certified installation ensures your metal system qualifies for full warranty coverage and long-term performance.",
        materialTags: ["Standing Seam","Concealed Fastener","Cool-Roof Coatings","Snow Guards"],
        lifespan: "40–70+ years with proper installation",
        warranty: "Manufacturer system warranties with certified installation + 25-year workmanship",
        idealFor: "Both",
        faqs: [{"question":"Is metal roofing louder in rain or hail?","answer":"With proper underlayment and a solid deck, modern metal systems are quiet and comfortable — comparable to other premium roof types."}],
        icon: "layers",
        image: ROOF_IMAGES.servicesPage.offerings.metal,
        imageAlt: "Premium standing seam metal roof with crisp vertical seams",
        href: "/services/metal-roofing",
      },
      {
        id: "asphalt-shingle",
        title: "Asphalt Shingle Roofing",
        summary:
          "Designer architectural shingles with impact ratings, dimensional depth, and strong warranties.",
        description:
          "Architectural asphalt shingles remain the most versatile premium choice for Front Range homes — combining rich color, layered dimension, and Class 3–4 impact options engineered for hail country.",
        whenNeeded:
          "Best for traditional and transitional homes seeking refined aesthetics, proven durability, and excellent value without sacrificing manufacturer-backed protection.",
        benefits: [
          "Wide range of colors and shadow-line profiles",
          "Impact-resistant options for hail-prone neighborhoods",
          "Strong manufacturer warranty programs",
          "Balanced cost-to-performance for luxury residences",
        ],
        materials:
          "Laminated architectural shingles, starter strips, ridge caps, synthetic underlayment, and ice-and-water shield in vulnerable zones.",
        performance: [
          "Typical lifespan: 25–40 years depending on product line",
          "Wind ratings commonly 110–130+ mph when installed correctly",
          "Low maintenance with periodic inspection recommended",
        ],
        trustNote:
          "We install to manufacturer specification so your material warranty and our workmanship coverage both remain fully enforceable.",
        materialTags: ["Architectural Shingles","Impact-Rated Options","Synthetic Underlayment","Ridge Caps"],
        lifespan: "25–40 years depending on product line",
        warranty: "Manufacturer warranties with spec-compliant install + 25-year workmanship",
        idealFor: "Residential",
        faqs: [{"question":"Are impact-rated shingles worth it in Colorado?","answer":"In hail-prone Front Range neighborhoods, Class 3–4 impact shingles can improve durability and may support insurance advantages."}],
        icon: "layout",
        image: ROOF_IMAGES.servicesPage.offerings.asphalt,
        imageAlt:
          "Roofer finishing installation on a new architectural asphalt shingle roof",
        href: "/services/asphalt-shingle",
      },
      {
        id: "flat-roofing",
        title: "Flat Roofing",
        summary:
          "Low-slope membrane systems engineered for watertight performance on modern and commercial structures.",
        description:
          "Flat and low-slope roofs demand different engineering than steep slopes. We install heat-welded and multi-ply membrane systems with proper drainage detailing, edge metal, and penetration flashing for lasting waterproofing.",
        whenNeeded:
          "Essential for modern residences, rooftop decks, additions, and commercial buildings where traditional shingles cannot shed water effectively.",
        benefits: [
          "Reliable waterproofing on low-slope surfaces",
          "Reflective membranes that reduce cooling loads",
          "Compatible with rooftop equipment and foot traffic zones",
          "Clean modern aesthetic for contemporary architecture",
        ],
        materials:
          "TPO, EPDM, and modified bitumen systems with tapered insulation, cover boards, and custom edge metal where specified.",
        performance: [
          "Typical lifespan: 20–30+ years with maintenance",
          "Seam strength critical for Colorado freeze-thaw cycles",
          "Energy-efficient white/reflective options available",
        ],
        trustNote:
          "Our commercial-grade detailing standards apply to residential flat roofs as well — no shortcuts at parapets, drains, or penetrations.",
        materialTags: ["TPO","EPDM","Modified Bitumen","Custom Edge Metal"],
        lifespan: "20–30+ years with proper maintenance",
        warranty: "Membrane manufacturer warranties + 25-year workmanship guarantee",
        idealFor: "Both",
        faqs: [{"question":"Can flat roofs handle Colorado winters?","answer":"Yes — when drainage, insulation, and seams are detailed correctly for freeze-thaw cycles and snow load."}],
        icon: "square",
        image: ROOF_IMAGES.servicesPage.offerings.flat,
        imageAlt: "Professional flat roof membrane with clean edge detailing",
        href: "/services/flat-roofing",
      },
      {
        id: "commercial-roofing",
        title: "Commercial Roofing",
        summary:
          "TPO, modified bitumen, and metal solutions for boutique commercial and multi-family properties.",
        description:
          "Commercial roofing requires scheduling discipline, tenant coordination, and systems that withstand equipment traffic. We deliver TPO, modified bitumen, and metal solutions with clear scopes, timelines, and warranty documentation for property managers and owners.",
        whenNeeded:
          "Ideal for retail, office, multi-family, and light industrial properties needing long-term waterproofing with minimal business disruption.",
        benefits: [
          "Systems selected for traffic, equipment, and exposure",
          "Phased work plans that protect operations",
          "Documented warranties for asset management files",
          "Lifecycle guidance that supports capital planning",
        ],
        materials:
          "TPO, modified bitumen, standing seam metal, and hybrid assemblies with commercial flashing and drainage components.",
        performance: [
          "Service life aligned to asset strategy: 20–40+ years",
          "Reflective roofs support energy and comfort goals",
          "Maintenance programs available after installation",
        ],
        trustNote:
          "Fully licensed and insured for commercial work, with certificates of insurance provided upon request.",
        materialTags: ["TPO","Modified Bitumen","Standing Seam Metal","Commercial Flashing"],
        lifespan: "20–40+ years aligned to asset strategy",
        warranty: "Documented manufacturer and workmanship warranties for property records",
        idealFor: "Commercial",
        faqs: [{"question":"Can work be phased around business hours?","answer":"Yes. We plan phased installs and access routes to minimize disruption for tenants and operations."}],
        icon: "building",
        image: ROOF_IMAGES.servicesPage.offerings.commercial,
        imageAlt: "Commercial metal roofing panels with clean professional seams",
        href: "/services/commercial-roofing",
      },
      {
        id: "roof-inspection",
        title: "Roof Inspection",
        summary:
          "Drone-assisted assessments with photo documentation and clear, pressure-free recommendations.",
        description:
          "A professional inspection reveals issues long before they become emergencies. We combine aerial and on-roof evaluation with high-resolution photography so you can see exactly what we see — and decide with confidence.",
        whenNeeded:
          "Recommended annually, after major storms, before buying or selling a home, or whenever you suspect leaks, aging, or ventilation problems.",
        benefits: [
          "Early detection that prevents costly interior damage",
          "Clear photo evidence for insurance or planning",
          "Honest guidance on repair vs. replacement",
          "Baseline documentation for future maintenance",
        ],
        materials:
          "Drone imagery, moisture indicators, and detailed condition reporting across shingles, flashings, valleys, vents, and drainage.",
        performance: [
          "Complimentary for estimate-ready projects",
          "Typically completed in a single site visit",
          "Written findings delivered with next-step options",
        ],
        trustNote:
          "Inspections are educational — never high-pressure. You leave with clarity, whether you proceed with Supreme Roofing or not.",
        materialTags: ["Drone Imagery","Moisture Indicators","Condition Reporting"],
        lifespan: "Best performed annually or after major storms",
        warranty: "Complimentary inspection with clear, pressure-free recommendations",
        idealFor: "Both",
        faqs: [{"question":"Is the inspection really free?","answer":"Yes for estimate-ready projects. You receive photo documentation and honest next-step guidance either way."}],
        icon: "scan",
        image: ROOF_IMAGES.servicesPage.offerings.inspection,
        imageAlt:
          "Roofing technicians inspecting and measuring asphalt shingles on a steep roof",
        href: "/services/roof-inspection",
      },
      {
        id: "storm-damage",
        title: "Storm Damage Restoration",
        summary:
          "Hail and wind restoration with insurance documentation support and complete rebuilds.",
        description:
          "After hail or wind events, we document damage thoroughly, coordinate with adjusters when needed, and restore your roof to a premium standard — whether that means targeted repair or full replacement with upgraded materials.",
        whenNeeded:
          "After severe hail, high winds, or when neighbors in your area are filing roof claims and you want a professional assessment of your property.",
        benefits: [
          "Accurate scope that reflects full damage",
          "Support navigating insurance documentation",
          "Restoration that improves on pre-storm performance",
          "Peace of mind through a chaotic claims process",
        ],
        materials:
          "Impact-rated shingles, metal systems, and matching accessories specified for Front Range storm exposure.",
        performance: [
          "Emergency tarping available when needed",
          "Photo documentation suitable for claim files",
          "Upgrade paths to Class 3–4 impact materials",
        ],
        trustNote:
          "We help you understand your options clearly — including financing placeholders for out-of-pocket portions when insurance does not cover everything.",
        materialTags: ["Impact-Rated Shingles","Metal Systems","Insurance Documentation"],
        lifespan: "Restores protection and can upgrade storm performance",
        warranty: "Full manufacturer and workmanship coverage on restored systems",
        idealFor: "Both",
        faqs: [{"question":"Do you help with insurance claims?","answer":"We document damage thoroughly and coordinate with adjusters when needed so your claim reflects the full scope of necessary work."}],
        icon: "cloud-rain",
        image: ROOF_IMAGES.servicesPage.offerings.storm,
        imageAlt:
          "Storm-damaged residential roof with missing and displaced tiles needing restoration",
        href: "/services/storm-damage",
      },
      {
        id: "emergency-roofing",
        title: "Emergency Roofing",
        summary:
          "24/7 tarping and rapid response when weather threatens your home's interior.",
        description:
          "When a sudden leak or storm breach puts your interiors at risk, our emergency team mobilizes to tarp, stabilize, and protect — then transitions you into a lasting repair or replacement plan.",
        whenNeeded:
          "Call immediately for active leaks during storms, fallen branches through the roof, wind-lifted sections, or any opening that exposes your home to water.",
        benefits: [
          "Rapid protection of interiors and belongings",
          "Stabilization until permanent work can begin",
          "Clear communication during stressful moments",
          "Seamless handoff into full restoration",
        ],
        materials:
          "Heavy-duty tarping systems, temporary seals, and secure fastening methods designed for short-term weather defense.",
        performance: [
          "24/7 emergency response availability",
          "On-site stabilization typically same day when conditions allow",
          "Follow-up inspection scheduled for permanent repair",
        ],
        trustNote:
          "Emergency response is staffed by the same licensed professionals who handle our permanent installations — not an unknown subcontracted crew.",
        materialTags: ["Heavy-Duty Tarping","Temporary Seals","Rapid Stabilization"],
        lifespan: "Immediate short-term protection until permanent repair",
        warranty: "Handled by licensed crews with follow-up permanent repair plan",
        idealFor: "Both",
        faqs: [{"question":"How fast can you respond?","answer":"We offer 24/7 emergency response and typically stabilize same day when conditions allow."}],
        icon: "siren",
        image: ROOF_IMAGES.servicesPage.offerings.emergency,
        imageAlt:
          "Damaged roof being prepared for emergency protection and restoration",
        href: "/services/emergency-roofing",
      },
      {
        id: "gutter-installation",
        title: "Gutter Installation",
        summary:
          "Seamless gutters and ventilation upgrades that protect fascia, foundations, and roof lifespan.",
        description:
          "Proper water management is essential to roof longevity. We install seamless gutter systems, downspouts, and ventilation improvements that keep moisture away from fascia, siding, and foundations while supporting healthy attic airflow.",
        whenNeeded:
          "Needed when gutters overflow, pull away from the fascia, stain siding, or when a new roof installation requires integrated drainage and ventilation upgrades.",
        benefits: [
          "Protects foundation and landscaping from runoff",
          "Reduces fascia and eave rot risk",
          "Improves attic airflow when paired with ventilation",
          "Completes a cohesive roof-system installation",
        ],
        materials:
          "Seamless aluminum gutters, hidden hangers, downspouts, leaf management options, and ridge or soffit ventilation components.",
        performance: [
          "Custom-fit to your roof's drainage pattern",
          "Low-maintenance designs available",
          "Best results when installed with a new or restored roof",
        ],
        trustNote:
          "Gutters and ventilation are specified as part of a complete roofing system — not an afterthought — so performance and appearance stay aligned.",
        materialTags: ["Seamless Aluminum","Hidden Hangers","Downspouts","Ventilation"],
        lifespan: "Long-term protection when sized and installed correctly",
        warranty: "Workmanship coverage on gutter and ventilation upgrades",
        idealFor: "Residential",
        faqs: [{"question":"Should gutters be replaced with a new roof?","answer":"Often yes. Integrating gutters and ventilation with a roof project protects fascia and maximizes system performance."}],
        icon: "wind",
        image: ROOF_IMAGES.servicesPage.offerings.gutters,
        imageAlt:
          "Close-up of technician fastening metal roofing and drainage hardware with precision",
        href: "/services/gutter-installation",
      },
    ] satisfies ServiceOffering[],
  },

  systems: {
    id: "roofing-systems",
    eyebrow: "Roofing Systems",
    title: "Materials Engineered for Colorado Living",
    description:
      "We specify systems based on architecture, exposure, and performance goals — never a one-size-fits-all recommendation.",
    items: [
      {
        id: "architectural-asphalt",
        title: "Architectural Asphalt Shingles",
        description:
          "Dimensional laminated shingles that deliver classic curb appeal with modern impact resistance and wind ratings suited to Front Range weather.",
        advantages: [
          "25–40 year expected service life on premium lines",
          "Class 3–4 impact options for hail country",
          "Rich color depth and dimensional shadow lines",
          "Manufacturer warranties with certified installation",
        ],
        idealFor:
          "Traditional and transitional homes seeking refined aesthetics, weather protection, and proven durability.",
        image: ROOF_IMAGES.servicesPage.systems.asphalt,
        imageAlt:
          "Newly installed architectural asphalt shingle roof with clean ridge detailing",
      },
      {
        id: "standing-seam-metal",
        title: "Standing Seam Metal Roofing",
        description:
          "Concealed-fastener metal panels that shed snow efficiently, reflect heat, and create a sculptural silhouette against mountain skies.",
        advantages: [
          "50+ year potential service life",
          "Superior snow shedding and fire resistance",
          "Energy-efficient cool-roof performance",
          "Striking modern architectural presence",
        ],
        idealFor:
          "Contemporary homes, mountain properties, and owners prioritizing longevity.",
        image: ROOF_IMAGES.servicesPage.systems.metal,
        imageAlt: "Premium standing seam metal roof with crisp vertical seams",
      },
      {
        id: "epdm-rubber",
        title: "EPDM Rubber Roofing",
        description:
          "Durable synthetic rubber membranes trusted for low-slope applications where watertight reliability is the primary performance metric.",
        advantages: [
          "Excellent puncture and UV resistance",
          "Flexible through freeze-thaw cycles",
          "Proven long-term waterproofing",
          "Cost-effective commercial performance",
        ],
        idealFor:
          "Low-slope residential additions, garages, and select commercial roofs.",
        image: ROOF_IMAGES.servicesPage.systems.epdm,
        imageAlt: "Low-slope EPDM rubber roofing membrane installation",
      },
      {
        id: "tpo-roofing",
        title: "TPO Roofing",
        description:
          "Heat-welded thermoplastic membranes that combine reflective energy savings with robust seam strength for flat and low-slope roofs.",
        advantages: [
          "Highly reflective cool-roof surface",
          "Heat-welded seams for watertight integrity",
          "Lightweight and efficient to install",
          "Ideal for multi-family and commercial",
        ],
        idealFor:
          "Flat commercial roofs, modern residences, and energy-conscious properties.",
        image: ROOF_IMAGES.servicesPage.systems.tpo,
        imageAlt: "Professional TPO flat roof with clean edge detailing",
      },
      {
        id: "modified-bitumen",
        title: "Modified Bitumen",
        description:
          "Multi-ply asphalt-based systems that provide redundant waterproofing layers and dependable performance on low-slope commercial structures.",
        advantages: [
          "Multi-layer redundancy against leaks",
          "Strong resistance to foot traffic",
          "Proven commercial track record",
          "Flexible installation methods",
        ],
        idealFor:
          "Commercial buildings and low-slope roofs requiring rugged waterproofing.",
        image: ROOF_IMAGES.servicesPage.systems.bitumen,
        imageAlt: "Modified bitumen commercial roofing system close-up",
      },
      {
        id: "clay-tile",
        title: "Clay & Composite Tile Roofing",
        description:
          "Timeless tile profiles that deliver distinctive curb appeal, excellent thermal mass, and lasting character for estate and Mediterranean-inspired homes.",
        advantages: [
          "Distinctive architectural aesthetic",
          "Excellent longevity and fire resistance",
          "Strong thermal performance",
          "Premium estate-level curb presence",
        ],
        idealFor:
          "Estate and character homes where texture and timeless style are paramount.",
        image: ROOF_IMAGES.servicesPage.systems.tile,
        imageAlt: "Clean luxury terracotta tile roof with refined ridge lines",
      },
    ] satisfies RoofingSystem[],
  },

  whyChoose: {
    id: "why-our-services",
    eyebrow: "Why Choose Our Services",
    title: "The Advantages Behind Every Estimate",
    description:
      "Premium results are not accidental. They come from licensed professionals, certified methods, and an ownership experience designed around your confidence.",
    items: [
      {
        title: "Licensed Professionals",
        description:
          "Fully licensed and insured Colorado roofing specialists with documented credentials on every project.",
        icon: "badge-check",
      },
      {
        title: "Premium Materials",
        description:
          "Architectural-grade systems selected for hail resistance, snow load, and Front Range UV exposure.",
        icon: "gem",
      },
      {
        title: "Manufacturer Warranties",
        description:
          "Registered material warranties paired with our 25-year workmanship coverage for lasting protection.",
        icon: "shield",
      },
      {
        title: "Certified Installation",
        description:
          "Manufacturer-certified crews who install to specification — not approximate standards.",
        icon: "award",
      },
      {
        title: "Insurance Assistance",
        description:
          "Drone documentation and adjuster coordination that helps storm claims reflect the full scope of work.",
        icon: "file-check",
      },
      {
        title: "Emergency Response",
        description:
          "24/7 tarping and rapid mobilization when weather threatens your home's interior.",
        icon: "zap",
      },
      {
        title: "Transparent Pricing",
        description:
          "Line-item proposals with zero hidden fees, pressure tactics, or surprise change orders.",
        icon: "receipt",
      },
      {
        title: "Clean Job Sites",
        description:
          "Daily magnetic nail sweeps, property protection, and a final site that looks as good as the roof.",
        icon: "sparkles",
      },
    ] satisfies FeatureCard[],
  },

  process: {
    id: "services-process",
    eyebrow: "Our Process",
    title: "A Clear Path From Inspection to Warranty",
    description:
      "Every engagement follows a structured timeline designed around clarity, craftsmanship, and your peace of mind.",
    steps: [
      {
        step: 1,
        title: "Inspection",
        description:
          "On-site or drone assessment with photo documentation, moisture indicators, and an honest condition report.",
      },
      {
        step: 2,
        title: "Consultation",
        description:
          "A detailed conversation about goals, architecture, budget, and the systems best suited to your property.",
      },
      {
        step: 3,
        title: "Detailed Proposal",
        description:
          "A transparent, line-item proposal with timeline, scope, warranties, and zero ambiguity about investment.",
      },
      {
        step: 4,
        title: "Material Selection",
        description:
          "Curated samples and finish guidance so color, texture, and performance align with your home's character.",
      },
      {
        step: 5,
        title: "Installation",
        description:
          "Certified crews execute with daily updates, property protection, and meticulous attention to every detail.",
      },
      {
        step: 6,
        title: "Final Inspection",
        description:
          "Multi-point quality verification and a walkthrough where we explain every aspect of your completed roof.",
      },
      {
        step: 7,
        title: "Warranty",
        description:
          "Registered manufacturer and workmanship warranties with ongoing support whenever you need us.",
      },
    ] satisfies ProcessStep[],
  },

  featuredProjects: {
    id: "featured-projects",
    eyebrow: "Featured Projects",
    title: "Craftsmanship You Can See",
    description:
      "A selection of recent premium installations across the Denver metro — each completed with architectural-grade materials and exacting detail.",
    items: [
      {
        id: "cherry-hills-estate",
        title: "Cherry Hills Estate",
        location: "Cherry Hills Village, CO",
        roofType: "Architectural Asphalt Shingles",
        summary:
          "Full tear-off replacement with copper flashing accents and custom ridge detailing on a private estate residence.",
        image: ROOF_IMAGES.servicesPage.projects.cherryHills,
        imageAlt:
          "Completed architectural asphalt shingle roof on a luxury residential estate",
        href: "/#gallery",
      },
      {
        id: "boulder-modern",
        title: "Boulder Modern Residence",
        location: "Boulder, CO",
        roofType: "Standing Seam Metal",
        summary:
          "Metal roof conversion with integrated snow retention and enhanced attic ventilation for mountain climate performance.",
        image: ROOF_IMAGES.servicesPage.projects.boulder,
        imageAlt: "Standing seam metal roof on a modern Boulder residence",
        href: "/#gallery",
      },
      {
        id: "wash-park-classic",
        title: "Wash Park Classic",
        location: "Denver, CO",
        roofType: "Premium Clay Tile",
        summary:
          "Storm damage restoration with historically sensitive tile materials that honor the neighborhood's classic character.",
        image: ROOF_IMAGES.servicesPage.projects.washPark,
        imageAlt:
          "Restored luxury clay tile roof with refined character in Wash Park",
        href: "/#gallery",
      },
    ] satisfies FeaturedProject[],
  },

  faq: {
    id: "services-faq",
    eyebrow: "Services FAQ",
    title: "Answers About Our Roofing Services",
    description:
      "Straightforward guidance to help you choose the right service, material, and timeline for your home.",
    items: [
      {
        question: "How long does a roof replacement take?",
        answer:
          "Most residential roof replacements are completed in 2–5 days depending on square footage, pitch, material, and weather. We provide a project-specific timeline in your proposal and send daily progress updates from start to finish.",
      },
      {
        question: "Do you offer financing?",
        answer:
          "Yes. We partner with trusted lenders to offer flexible monthly payment plans, including 0% interest options for qualified homeowners. Your project manager will review current programs during your consultation.",
      },
      {
        question: "Do you install metal roofs?",
        answer:
          "Absolutely. Standing seam and concealed-fastener metal roofing are among our most requested premium systems. We help you select panel profile, finish, and snow retention options suited to Colorado winters.",
      },
      {
        question: "What roofing material lasts the longest?",
        answer:
          "Properly installed standing seam metal typically offers the longest service life — often 50 years or more. High-end architectural shingles, slate-profile composites, and quality commercial membranes also deliver excellent longevity when specified correctly for your structure.",
      },
      {
        question: "How do I know if I need a new roof?",
        answer:
          "Common indicators include curling or missing shingles, recurring leaks, granule loss in gutters, soft decking, or a roof approaching 15–20+ years of age. A complimentary inspection gives you a clear, photo-documented assessment before you commit to replacement.",
      },
      {
        question: "Can you help with storm damage and insurance claims?",
        answer:
          "Yes. We document hail and wind damage with high-resolution photography, coordinate with adjusters when needed, and restore your roof to a premium standard — whether that means targeted repair or a full replacement.",
      },
      {
        question: "Are your installations warrantied?",
        answer:
          "Yes. Every project includes manufacturer material warranties where applicable, plus our 25-year workmanship guarantee. We register coverage at project close so your protection is documented and enforceable.",
      },
    ] satisfies FAQItem[],
  },

  cta: {
    id: "services-cta",
    eyebrow: "Complimentary Inspection",
    title: "Ready to Protect What Matters Most?",
    description:
      "Schedule a free inspection and receive a clear, line-item proposal from licensed Colorado roofing professionals. No pressure — just expert guidance, premium options, and a path you can trust.",
    primaryCta: { label: "Get a Free Estimate", href: "/#quote" },
    secondaryCta: { label: "Call Now", href: COMPANY.phoneHref },
    trustItems: [
      "Licensed & Insured",
      "Free Inspections",
      "25-Year Workmanship Warranty",
      "Financing Available",
    ],
  },
} as const;

export function getServiceOfferingBySlug(slug: string) {
  return SERVICES_PAGE.offerings.items.find((item) => item.id === slug);
}

export function getAllServiceOfferingSlugs() {
  return SERVICES_PAGE.offerings.items.map((item) => item.id);
}

/* Legacy exports */
export const COMPANY_STATS = TRUST_SECTION.stats;
