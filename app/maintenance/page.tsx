import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { CoreCapabilities } from "@/features/maintenance/components/core-capabilities";
import { FieldStandards } from "@/features/maintenance/components/field-standards";
import { MaintenanceCta } from "@/features/maintenance/components/maintenance-cta";
import { MaintenanceHero } from "@/features/maintenance/components/maintenance-hero";
import { TechnologyCollaborators } from "@/features/maintenance/components/technology-collaborators";
import { buildDivisionPageJsonLd, buildPageMetadata } from "@/lib/seo";

const title = "Samansco Maintenance · Solar O&M & 24/7 SCADA Monitoring";
const description =
  "Samansco Maintenance is a standalone Operations & Maintenance (O&M) company dedicated to caring for 20- to 25-year utility-scale and commercial & industrial solar and battery energy storage assets across Zimbabwe.";

export const metadata: Metadata = buildPageMetadata({
  path: "/maintenance",
  title: {
    absolute: title,
  },
  description,
  keywords: [
    "Samansco Maintenance",
    "solar operations and maintenance Zimbabwe",
    "SCADA solar monitoring",
    "drone thermographic solar inspection",
    "IEC 62446-3 solar audits",
    "inverter and BESS OEM warranty repair",
  ],
  ogImage: "/images/maintenance-plant-dusk.jpg",
  ogImageAlt:
    "Utility-scale solar array and Samansco Maintenance field vehicle at golden hour in Zimbabwe.",
});

const maintenanceJsonLd = buildDivisionPageJsonLd({
  subsidiary: "maintenance",
  pageName: title,
  pageDescription: description,
  breadcrumbName: "Samansco Maintenance",
  path: "/maintenance",
  catalogName: "Solar & BESS Operations and Maintenance (O&M)",
  services: [
    {
      name: "Utility-Scale & C&I Solar O&M",
      description:
        "Preventive and corrective maintenance contracts protecting warranties and plant availability across 20- to 25-year asset lifecycles, including IV-curve testing and rapid field dispatch.",
      serviceType: "Solar Plant Operations & Maintenance",
    },
    {
      name: "24/7 Asset Monitoring & Optimization",
      description:
        "Continuous SCADA and cloud telemetry, automated fault and alarm triage, string-level anomaly detection, storage dispatch optimization, and monthly performance ratio reporting.",
      serviceType: "SCADA Telemetry & Asset Monitoring",
    },
    {
      name: "Drone-Assisted Thermographic Audits",
      description:
        "Radiometric drone infrared inspections aligned with IEC 62446-3 using autonomous flight paths to identify micro-cracks, bypassed diodes, and hotspot anomalies.",
      serviceType: "Thermographic Solar Inspection",
    },
    {
      name: "OEM Repairs & Warranty Support",
      description:
        "Authorized local repair center and technical warranty claim management for inverters, battery energy storage systems, and power electronics.",
      serviceType: "Inverter & BESS Repair Services",
    },
  ],
});

export default function MaintenancePage() {
  return (
    <>
      <JsonLd data={maintenanceJsonLd} />
      <MaintenanceHero />
      <CoreCapabilities />
      <FieldStandards />
      <TechnologyCollaborators />
      <MaintenanceCta />
    </>
  );
}
