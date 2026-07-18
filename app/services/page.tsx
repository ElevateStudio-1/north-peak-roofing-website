import { FeaturedProjects } from "@/components/sections/services/FeaturedProjects";
import { RoofingSystems } from "@/components/sections/services/RoofingSystems";
import { ServicesCTA } from "@/components/sections/services/ServicesCTA";
import { ServicesFAQ } from "@/components/sections/services/ServicesFAQ";
import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { ServicesIntro } from "@/components/sections/services/ServicesIntro";
import { ServicesOfferings } from "@/components/sections/services/ServicesOfferings";
import { ServicesProcess } from "@/components/sections/services/ServicesProcess";
import { WhyChooseServices } from "@/components/sections/services/WhyChooseServices";
import { JsonLd } from "@/components/seo/JsonLd";
import { getServicesPageJsonLd } from "@/lib/seo";
import { COMPANY, SERVICES_PAGE, SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";

const pageUrl = `${SITE_URL}${SERVICES_PAGE.metadata.path}`;

export const metadata: Metadata = {
  title: SERVICES_PAGE.metadata.title,
  description: SERVICES_PAGE.metadata.description,
  keywords: [
    "roofing services Denver",
    "roof replacement Colorado",
    "metal roofing Denver",
    "storm damage restoration",
    "commercial roofing",
    "premium roofing contractor",
    COMPANY.name,
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: pageUrl,
    siteName: COMPANY.name,
    title: `${SERVICES_PAGE.metadata.title} | ${COMPANY.name}`,
    description: SERVICES_PAGE.metadata.description,
    images: [
      {
        url: SERVICES_PAGE.hero.backgroundImage,
        width: 2400,
        height: 1600,
        alt: SERVICES_PAGE.hero.backgroundAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SERVICES_PAGE.metadata.title} | ${COMPANY.name}`,
    description: SERVICES_PAGE.metadata.description,
    images: [SERVICES_PAGE.hero.backgroundImage],
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={getServicesPageJsonLd()} />
      <main id="main-content">
        <ServicesHero />
        <ServicesIntro />
        <ServicesOfferings />
        <RoofingSystems />
        <WhyChooseServices />
        <ServicesProcess />
        <FeaturedProjects />
        <ServicesFAQ />
        <ServicesCTA />
      </main>
    </>
  );
}
