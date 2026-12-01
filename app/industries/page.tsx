import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { CapabilityMatrix } from "@/features/industries/components/capability-matrix";
import { CredentialStrip } from "@/features/industries/components/credential-strip";
import { Endorsements } from "@/features/industries/components/endorsements";
import { EnquiryCta } from "@/features/industries/components/enquiry-cta";
import { HardwareShowcase } from "@/features/industries/components/hardware-showcase";
import { IndustriesHero } from "@/features/industries/components/industries-hero";
import { PartnerWall } from "@/features/industries/components/partner-wall";
import { ProjectGallery } from "@/features/industries/components/project-gallery";
import { buildDivisionPageJsonLd, buildPageMetadata } from "@/lib/seo";

const title = "Samansco Industries · Solar EPC, Equipment Supply & Water Systems";
const description =
  "Samansco Industries (Pvt) Ltd is the founding operating company behind the original Samansco solar brand, operating as an independent infrastructure entity focused on heavy EPC, technical distribution, and community water projects.";

export const metadata: Metadata = buildPageMetadata({
  path: "/industries",
  title,
  description,
  keywords: [
    "Samansco Industries",
    "solar EPC Zimbabwe",
    "solar equipment distribution Zimbabwe",
    "LORENTZ solar water pumping Zimbabwe",
    "Tier-1 PV modules and BESS",
    "NGO solar water solutions",
  ],
  ogImage: "/images/office-showroom-solar-display.jpg",
  ogImageAlt:
    "Samansco Industries solar engineering showroom and technical distribution display in Harare, Zimbabwe.",
});

const industriesJsonLd = buildDivisionPageJsonLd({
  subsidiary: "industries",
  pageName: title,
  pageDescription: description,
  breadcrumbName: "Samansco Industries",
  path: "/industries",
  catalogName: "Solar EPC, Equipment Distribution & Water Infrastructure",
  services: [
    {
      name: "Solar Equipment Supply & Technical Distribution",
      description:
        "Wholesale distribution and direct factory warranty coordination across Zimbabwe for Tier-1 PV modules, hybrid and grid-tie inverters, Gel and Lithium BESS storage banks, and certified BOS switchgear from OEM partners including Huawei, Sigenergy, JA Solar, Jinko Solar, Trina Solar, Victron Energy, BYD Energy, and LORENTZ.",
      serviceType: "Solar Equipment Wholesale & Distribution",
    },
    {
      name: "EPC & Turnkey Project Delivery",
      description:
        "Complete electrical, structural, and civil engineering delivery for utility-scale, commercial and industrial (C&I), mini-grid, microgrid, telecom, and municipal solar street lighting projects engineered to IEC and ZWS standards.",
      serviceType: "Solar Engineering, Procurement & Construction (EPC)",
    },
    {
      name: "NGO & Solar Water Solutions (Water Is Life)",
      description:
        "Official LORENTZ Premier Partner delivering helical rotor deep-well submersible solar pumping systems, rural piped community water schemes, clinic supplies, and agricultural drip irrigation networks.",
      serviceType: "Solar Water Pumping Infrastructure",
    },
  ],
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={industriesJsonLd} />
      <IndustriesHero />
      <CredentialStrip />
      <CapabilityMatrix />
      <PartnerWall />
      <HardwareShowcase />
      <ProjectGallery />
      <Endorsements />
      <EnquiryCta />
    </>
  );
}
