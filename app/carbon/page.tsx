import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { CarbonCapabilities } from "@/features/carbon/components/carbon-capabilities";
import { CarbonCta } from "@/features/carbon/components/carbon-cta";
import { CarbonHero } from "@/features/carbon/components/carbon-hero";
import { CarbonMetrics } from "@/features/carbon/components/carbon-metrics";
import { CarbonRegistry } from "@/features/carbon/components/carbon-registry";
import { CarbonValueChain } from "@/features/carbon/components/carbon-value-chain";
import { CarbonYieldModel } from "@/features/carbon/components/carbon-yield-model";
import { buildDivisionPageJsonLd, buildPageMetadata } from "@/lib/seo";

const title = "Samansco Carbon · I-RECs, Verified Carbon Credits & ESG Advisory";
const description =
  "Samansco Carbon originates, certifies, and monetizes high-integrity I-RECs and verified carbon credits from Zimbabwean clean energy infrastructure.";

export const metadata: Metadata = buildPageMetadata({
  path: "/carbon",
  title,
  description,
  keywords: [
    "Samansco Carbon",
    "I-RECs Zimbabwe",
    "International Renewable Energy Certificates",
    "verified carbon credits Zimbabwe",
    "Article 6 carbon projects",
    "GHG Protocol IFRS S1 S2 ESG advisory",
  ],
  ogImage: "/images/carbon-hero-landscape.jpg",
  ogImageAlt:
    "Utility-scale solar photovoltaic array within the Zimbabwean landscape supporting verified carbon and I-REC origination.",
});

const carbonJsonLd = buildDivisionPageJsonLd({
  subsidiary: "carbon",
  pageName: title,
  pageDescription: description,
  breadcrumbName: "Samansco Carbon",
  path: "/carbon",
  catalogName: "I-RECs, Verified Carbon Credits & ESG Advisory",
  services: [
    {
      name: "Renewable Energy Certificates (I-RECs)",
      description:
        "End-to-end registration, issuance, bilateral transfer, and retirement of International Renewable Energy Certificates via Evident and the I-REC Standard for Scope 2 corporate compliance.",
      serviceType: "I-REC Registration & Monetization",
    },
    {
      name: "Carbon Credit Project Development",
      description:
        "Project design, baseline methodology, and third-party auditing for solar microgrids, rural clean water schemes, and energy efficiency programs aligned with Article 6.2/6.4, Verra (VCS), and Gold Standard.",
      serviceType: "Carbon Credit Origination & Certification",
    },
    {
      name: "Carbon Footprinting & ESG Advisory",
      description:
        "GHG Protocol-compliant Scope 1, 2, and 3 footprint audits, IFRS S1/S2 and CSRD disclosure readiness, and Science-Based Targets (SBTi) net-zero transition modeling.",
      serviceType: "Corporate ESG & Emissions Advisory",
    },
  ],
});

export default function CarbonPage() {
  return (
    <>
      <JsonLd data={carbonJsonLd} />
      <CarbonHero />
      <CarbonMetrics />
      <CarbonCapabilities />
      <CarbonYieldModel />
      <CarbonValueChain />
      <CarbonRegistry />
      <CarbonCta />
    </>
  );
}
