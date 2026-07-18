import {
  COMPANY,
  REVIEWS_SECTION,
  SERVICES_PAGE,
  SITE_URL,
} from "@/lib/site-config";

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    name: COMPANY.name,
    description: COMPANY.description,
    url: SITE_URL,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    foundingDate: String(COMPANY.founded),
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address.street,
      addressLocality: COMPANY.address.city,
      addressRegion: COMPANY.address.state,
      postalCode: COMPANY.address.zip,
      addressCountry: "US",
    },
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: 39.7392,
        longitude: -104.9903,
      },
      geoRadius: "120000",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(REVIEWS_SECTION.aggregateRating),
      reviewCount: String(REVIEWS_SECTION.totalReviews),
      bestRating: "5",
    },
    priceRange: "$$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "07:00",
        closes: "18:00",
      },
    ],
    sameAs: [
      COMPANY.social.instagram,
      COMPANY.social.facebook,
      COMPANY.social.linkedin,
    ],
  };
}

export function getServicesPageJsonLd() {
  const pageUrl = `${SITE_URL}${SERVICES_PAGE.metadata.path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: SERVICES_PAGE.metadata.title,
        description: SERVICES_PAGE.metadata.description,
        isPartOf: {
          "@type": "WebSite",
          name: COMPANY.name,
          url: SITE_URL,
        },
        about: {
          "@type": "RoofingContractor",
          name: COMPANY.name,
          url: SITE_URL,
        },
      },
      {
        "@type": "ItemList",
        name: "Supreme Roofing Services",
        itemListElement: SERVICES_PAGE.offerings.items.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Service",
            name: service.title,
            description: service.description,
            provider: {
              "@type": "RoofingContractor",
              name: COMPANY.name,
            },
            areaServed: COMPANY.serviceArea,
            url: `${SITE_URL}${service.href}`,
            image: service.image,
          },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: SERVICES_PAGE.faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}
