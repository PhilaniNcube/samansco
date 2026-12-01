import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { CommercialFramework } from "@/features/energy/components/commercial-framework";
import { EnergyEngagement } from "@/features/energy/components/energy-engagement";
import { EnergyHero } from "@/features/energy/components/energy-hero";
import { MarketMetrics } from "@/features/energy/components/market-metrics";
import { OfftakeEstimator } from "@/features/energy/components/offtake-estimator";
import { RegulatoryFramework } from "@/features/energy/components/regulatory-framework";
import { TradingDesk } from "@/features/energy/components/trading-desk";
import { ValueChain } from "@/features/energy/components/value-chain";
import { buildDivisionPageJsonLd, buildPageMetadata } from "@/lib/seo";

const title = "Samansco Energy · Commercial PPAs, Electricity Retail & SAPP Trading";
const description =
  "Samansco Energy is the commercial utility layer of Samansco Group: institutional long-term PPAs and SAPP wholesale electricity trading and wheeling in Zimbabwe.";

export const metadata: Metadata = buildPageMetadata({
  path: "/energy",
  title,
  description,
  keywords: [
    "Samansco Energy",
    "commercial PPA Zimbabwe",
    "Southern African Power Pool SAPP trading",
    "ZERA licensed electricity retail",
    "ZETDC grid wheeling Zimbabwe",
    "industrial power offtake",
  ],
  ogImage: "/images/energy-hero-substation.jpg",
  ogImageAlt:
    "High-voltage transmission substation and power corridors served by Samansco Energy in Zimbabwe.",
});

const energyJsonLd = buildDivisionPageJsonLd({
  subsidiary: "energy",
  pageName: title,
  pageDescription: description,
  breadcrumbName: "Samansco Energy",
  path: "/energy",
  catalogName: "Commercial Power Purchase Agreements & Electricity Trading",
  services: [
    {
      name: "Direct Electricity Retail & Long-Term PPAs",
      description:
        "Commercial and industrial (C&I) Power Purchase Agreements (5 to 20 years), zero-Capex off-taker structures, fixed and indexed tariffs, and corporate energy cost hedging for mining and industrial baselines.",
      serviceType: "Power Purchase Agreement & Electricity Retail",
    },
    {
      name: "Wholesale Energy Trading & Grid Wheeling",
      description:
        "Bilateral energy trading contracts and Southern African Power Pool (SAPP) day-ahead and intra-day market participation, coordinating 33kV to 400kV transmission wheeling across ZETDC substations under ZERA regulation.",
      serviceType: "Wholesale Electricity Trading & Grid Wheeling",
    },
  ],
});

export default function EnergyPage() {
  return (
    <>
      <JsonLd data={energyJsonLd} />
      <EnergyHero />
      <MarketMetrics />
      <CommercialFramework />
      <OfftakeEstimator />
      <ValueChain />
      <RegulatoryFramework />
      <TradingDesk />
      <EnergyEngagement />
    </>
  );
}
