import type { Metadata } from "next";
import { business } from "@/content/business";
import type { ServicePage } from "@/types/content";

export const isPreview = process.env.VERCEL_ENV === "preview";

export function pageMetadata(
  title: string,
  description: string,
  pathname = "/",
): Metadata {
  return {
    title: { absolute: `${title} | ${business.name}` },
    description,
    alternates: { canonical: pathname },
    openGraph: {
      title,
      description,
      url: pathname,
      siteName: business.name,
      locale: "pt_BR",
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Amanda Camargo Nails — nail designer, em breve em Sorocaba",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
    robots: isPreview
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

const organizationId = `${business.domain}/#organization`;
const personId = `${business.domain}/#amanda`;

// Organization e não LocalBusiness/NailSalon: ainda não há endereço físico em
// Sorocaba, e o Google exige endereço para marcação de negócio local.
export function siteSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: business.name,
        url: business.domain,
        logo: `${business.domain}/apple-icon.png`,
        image: `${business.domain}/images/amanda-editorial.webp`,
        description:
          "Nail design de Amanda Camargo: alongamento em gel com molde F1, banho de gel, manicure e pedicure. Em breve em Sorocaba.",
        telephone: `+${business.phone}`,
        sameAs: [business.instagramUrl],
        founder: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Amanda Camargo",
        jobTitle: "Nail designer",
        image: `${business.domain}/images/amanda-editorial.webp`,
        worksFor: { "@id": organizationId },
      },
      {
        "@type": "WebSite",
        "@id": `${business.domain}/#website`,
        url: business.domain,
        name: business.name,
        inLanguage: "pt-BR",
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export function serviceSchema(page: ServicePage) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.name,
    serviceType: page.name,
    description: page.description,
    url: `${business.domain}/servicos/${page.slug}`,
    image: `${business.domain}${page.image}`,
    provider: { "@id": organizationId },
  };
}

export function breadcrumbSchema(
  items: readonly { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${business.domain}${item.path}`,
    })),
  };
}

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
