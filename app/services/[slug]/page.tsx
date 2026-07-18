import { ServiceDetail } from "@/components/sections/services/ServiceDetail";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  COMPANY,
  getAllServiceOfferingSlugs,
  getServiceOfferingBySlug,
  SITE_URL,
} from "@/lib/site-config";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllServiceOfferingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceOfferingBySlug(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  const pageUrl = `${SITE_URL}${service.href}`;

  return {
    title: `${service.title} in Denver`,
    description: service.summary,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: pageUrl,
      siteName: COMPANY.name,
      title: `${service.title} | ${COMPANY.name}`,
      description: service.summary,
      images: [
        {
          url: service.image,
          width: 1200,
          height: 800,
          alt: service.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | ${COMPANY.name}`,
      description: service.summary,
      images: [service.image],
    },
  };
}

export default async function ServiceOfferingPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceOfferingBySlug(slug);

  if (!service) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: {
      "@type": "RoofingContractor",
      name: COMPANY.name,
      telephone: COMPANY.phone,
      url: SITE_URL,
    },
    areaServed: COMPANY.serviceArea,
    url: `${SITE_URL}${service.href}`,
    image: service.image,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ServiceDetail service={service} />
    </>
  );
}
