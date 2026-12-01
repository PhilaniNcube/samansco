import type { Metadata } from "next";
import { headOffice } from "@/lib/site";

function normalizeSiteUrl(raw: string | undefined): string {
  const trimmed = raw?.trim() || "https://www.samansco.com";
  return trimmed.endsWith("/") ? trimmed.slice(0, -1) : trimmed;
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
export const SITE_NAME = "Samansco Group";
export const SITE_DESCRIPTION =
  "A vertically integrated renewable energy and electricity group shaping Zimbabwe's clean energy future through heavy infrastructure execution, commercial power trading, and enduring operational stewardship.";
export const GOOGLE_SITE_VERIFICATION =
  "BPOOX3asHsdIgZ-VaNch1VhDLwBAWDgPnlsihKYFKfo";
export const SITE_LAST_MODIFIED = "2026-12-01";
export const DEFAULT_OG_IMAGE = "/images/home-hero.jpg";
export const DEFAULT_OG_IMAGE_ALT =
  "Commercial rooftop solar photovoltaic installation delivered by Samansco Group in Zimbabwe";

const HQ_GEO = {
  latitude: -17.825722,
  longitude: 31.082833,
};

const HQ_MAP_URL =
  "https://maps.google.com/?q=331+Samora+Machel+Avenue+Eastlea+Harare";

export function absoluteUrl(path: string): string {
  if (!path || path === "/") {
    return SITE_URL;
  }
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalizedPath}`;
}

export type PageMetadataOptions = {
  path: string;
  title: string | { absolute: string };
  description: string;
  keywords?: string[];
  ogImage?: string;
  ogImageAlt?: string;
  noIndex?: boolean;
};

function resolvePlainTitle(title: string | { absolute: string }): string {
  if (typeof title === "string") {
    return `${title} · ${SITE_NAME}`;
  }
  return title.absolute;
}

export function buildPageMetadata({
  path,
  title,
  description,
  keywords,
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt = DEFAULT_OG_IMAGE_ALT,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const plainTitle = resolvePlainTitle(title);

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph: {
      title: plainTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_ZW",
      type: "website",
      images: [
        {
          url: ogImage,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: plainTitle,
      description,
      images: [ogImage],
    },
  };
}

export type JsonLdValue = Record<string, unknown>;

const subsidiaries = [
  {
    id: "industries",
    name: "Samansco Industries",
    legalName: "Samansco Industries (Pvt) Ltd",
    path: "/industries",
    foundingDate: "1982",
    email: "industries@samansco.com",
    description:
      "Founding operating company behind the original Samansco solar brand, delivering utility and commercial solar EPC, direct Tier-1 equipment distribution, and NGO/community LORENTZ solar water systems across Zimbabwe.",
  },
  {
    id: "energy",
    name: "Samansco Energy",
    legalName: "Samansco Energy",
    path: "/energy",
    foundingDate: "2017",
    email: "energy@samansco.com",
    description:
      "Commercial utility layer executing institutional long-term Power Purchase Agreements (PPAs), electricity retail, and wholesale power trading and grid wheeling via ZETDC and the Southern African Power Pool (SAPP).",
  },
  {
    id: "maintenance",
    name: "Samansco Maintenance",
    legalName: "Samansco Maintenance",
    path: "/maintenance",
    foundingDate: "2013",
    email: "maintenance@samansco.com",
    description:
      "Standalone Operations & Maintenance (O&M) entity providing 24/7 SCADA asset monitoring, preventive servicing, drone-assisted thermographic audits, and authorized OEM repairs for 20- to 25-year solar and BESS assets.",
  },
  {
    id: "carbon",
    name: "Samansco Carbon",
    legalName: "Samansco Carbon",
    path: "/carbon",
    foundingDate: "2023",
    email: "carbon@samansco.com",
    description:
      "Environmental commodity and sustainability arm originating, certifying, and monetizing I-RECs and verified carbon credits while delivering GHG Protocol, IFRS S1/S2, and ESG advisory in Zimbabwe.",
  },
] as const;

export function subsidiaryId(slug: (typeof subsidiaries)[number]["id"]): string {
  return `${SITE_URL}/${slug}/#organization`;
}

export function buildOrganizationGraphJsonLd(): JsonLdValue {
  const orgId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: SITE_NAME,
        alternateName: ["Samansco", "Samansco Group"],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/images/samansco-logo.png"),
          width: 826,
          height: 254,
        },
        image: absoluteUrl(DEFAULT_OG_IMAGE),
        description: SITE_DESCRIPTION,
        foundingDate: "1982",
        address: {
          "@type": "PostalAddress",
          streetAddress: headOffice.street,
          addressLocality: "Eastlea, Harare",
          addressRegion: "Harare",
          addressCountry: "ZW",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: HQ_GEO.latitude,
          longitude: HQ_GEO.longitude,
        },
        telephone: headOffice.phone,
        email: headOffice.email,
        areaServed: {
          "@type": "Country",
          name: "Zimbabwe",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: headOffice.phone,
            email: headOffice.email,
            areaServed: "ZW",
            availableLanguage: "English",
          },
          ...subsidiaries.map((sub) => ({
            "@type": "ContactPoint",
            contactType: sub.name,
            email: sub.email,
            areaServed: "ZW",
            availableLanguage: "English",
          })),
        ],
        subOrganization: subsidiaries.map((sub) => ({
          "@type": "Organization",
          "@id": subsidiaryId(sub.id),
          name: sub.name,
          legalName: sub.legalName,
          url: absoluteUrl(sub.path),
          foundingDate: sub.foundingDate,
          email: sub.email,
          description: sub.description,
          parentOrganization: { "@id": orgId },
        })),
        knowsAbout: [
          "Solar EPC",
          "Battery Energy Storage Systems (BESS)",
          "Commercial & Industrial Power Purchase Agreements (PPAs)",
          "Southern African Power Pool (SAPP) Electricity Trading",
          "Electricity Wheeling",
          "ZERA Regulated Utility Operations",
          "Solar Operations and Maintenance (O&M)",
          "SCADA Asset Monitoring",
          "International Renewable Energy Certificates (I-RECs)",
          "Verified Carbon Credits",
          "Solar Water Pumping (LORENTZ)",
          "ESG & GHG Protocol Advisory",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: {
          "@id": orgId,
        },
      },
    ],
  };
}

export function buildBreadcrumbList(
  items: Array<{ name: string; path: string }>,
): JsonLdValue {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildHomePageJsonLd(): JsonLdValue {
  const orgId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "Samansco Group · The Future of Power, Delivered.",
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        about: { "@id": orgId },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#operating-companies`,
        name: "Samansco Group Operating Companies",
        numberOfItems: subsidiaries.length,
        itemListElement: subsidiaries.map((sub, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: sub.name,
          description: sub.description,
          url: absoluteUrl(sub.path),
        })),
      },
    ],
  };
}

export type DivisionServiceItem = {
  name: string;
  description: string;
  serviceType: string;
};

export type DivisionPageJsonLdOptions = {
  subsidiary: (typeof subsidiaries)[number]["id"];
  pageName: string;
  pageDescription: string;
  breadcrumbName: string;
  path: string;
  catalogName: string;
  services: DivisionServiceItem[];
};

export function buildDivisionPageJsonLd({
  subsidiary,
  pageName,
  pageDescription,
  breadcrumbName,
  path,
  catalogName,
  services,
}: DivisionPageJsonLdOptions): JsonLdValue {
  const pageUrl = absoluteUrl(path);
  const orgId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const providerId = subsidiaryId(subsidiary);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: pageName,
        description: pageDescription,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        about: { "@id": providerId },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@id": `${pageUrl}#breadcrumb`,
        ...buildBreadcrumbList([
          { name: "Samansco Group", path: "/" },
          { name: breadcrumbName, path },
        ]),
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: catalogName,
        description: pageDescription,
        provider: {
          "@id": providerId,
          parentOrganization: { "@id": orgId },
        },
        areaServed: {
          "@type": "Country",
          name: "Zimbabwe",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: catalogName,
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.name,
              description: service.description,
              serviceType: service.serviceType,
              areaServed: {
                "@type": "Country",
                name: "Zimbabwe",
              },
            },
          })),
        },
      },
    ],
  };
}

export function buildContactPageJsonLd(): JsonLdValue {
  const pageUrl = absoluteUrl("/contact");
  const orgId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Contact & Corporate Governance · Samansco Group",
        description:
          "Contact Samansco Group's Harare executive headquarters, route a commercial enquiry to an operating company desk, and review corporate governance, HSE, quality and environmental standards.",
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        about: { "@id": orgId },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@id": `${pageUrl}#breadcrumb`,
        ...buildBreadcrumbList([
          { name: "Samansco Group", path: "/" },
          { name: "Contact & Governance", path: "/contact" },
        ]),
      },
      {
        "@type": "LocalBusiness",
        "@id": `${pageUrl}#head-office`,
        name: "Samansco Group Executive Head Office",
        url: pageUrl,
        image: absoluteUrl("/images/contact-hero-hq.jpg"),
        telephone: headOffice.phone,
        email: headOffice.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: headOffice.street,
          addressLocality: "Eastlea, Harare",
          addressRegion: "Harare",
          addressCountry: "ZW",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: HQ_GEO.latitude,
          longitude: HQ_GEO.longitude,
        },
        hasMap: HQ_MAP_URL,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
            ],
            opens: "08:00",
            closes: "17:00",
          },
        ],
        parentOrganization: {
          "@id": orgId,
        },
      },
    ],
  };
}
