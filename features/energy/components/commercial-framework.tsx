import {
  ArrowLeftRightIcon,
  BadgeCheckIcon,
  FileSignatureIcon,
  TrendingUpIcon,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/samansco/section";
import {
  CapabilityBlock,
  type CapabilityBlockProps,
} from "@/features/energy/components/capability-block";
import { ProspectusDialog } from "@/features/energy/components/prospectus-dialog";

const capabilities: CapabilityBlockProps[] = [
  {
    icon: FileSignatureIcon,
    title: "Direct Electricity Retail & Long-Term PPAs",
    subtitle: "Tier-1 offtake structuring for mining and industrial baselines",
    description:
      "Tailored commercial and industrial (C&I) Power Purchase Agreements, multi-year fixed and indexed tariffs, corporate off-taker risk mitigation, and distributed rooftop/ground-mounted power sales.",
    capabilities: [
      "Long-term corporate energy cost hedging against grid escalation",
      "Zero-Capex off-taker options with guaranteed performance yields",
      "Demand-side management & dynamic industrial load profiling",
      "Bankable off-take contracts engineered to international project finance standards",
    ],
    metaLabel: "Tenure",
    metaValue: "5 to 20 years",
    status: "Tier-1 offtake",
    statusIcon: TrendingUpIcon,
    image: "/images/home-hero-source.webp",
    imageAlt:
      "Large commercial and industrial rooftop solar installation supplying long-term PPA baseload power.",
  },
  {
    icon: ArrowLeftRightIcon,
    title: "Wholesale Energy Trading & Grid Wheeling",
    subtitle: "Zimbabwe transmission wheeling & SAPP participation",
    description:
      "Bilateral energy trading contracts and market participation on the Southern African Power Pool (SAPP) day-ahead and intra-day markets, coordinating directly with Zimbabwe's national transmission utility.",
    capabilities: [
      "Transmission capacity allocation and grid corridor access across Zimbabwe",
      "High-voltage grid wheeling coordination with ZETDC transmission systems",
      "Arbitrage & reserve margin balancing on Day-Ahead Markets (DAM)",
      "Power flow optimization across Zimbabwe's interconnected substations",
    ],
    metaLabel: "Voltage",
    metaValue: "33kV to 400kV",
    status: "SAPP member",
    statusIcon: BadgeCheckIcon,
    image: "/images/energy-hero-substation.jpg",
    imageAlt:
      "High-voltage transmission substation and power corridors serving Zimbabwe's national grid.",
  },
];

/**
 * Commercial utility framework: the two contractual and trading scopes that
 * define Samansco Energy's revenue engine.
 */
export function CommercialFramework() {
  return (
    <Section
      tone="white"
      id="commercial-framework"
      className="scroll-mt-20"
    >
      <div className="shell section-y">
        <div className="mbe-10 flex flex-col gap-6 border-b border-hairline/60 pbe-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            title="Institutional Energy Operations"
            description="De-risking corporate energy consumption and optimizing utility-scale generation through structured power contracts and high-voltage grid wheeling."
            className="max-w-2xl"
          />
          <div className="shrink-0">
            <ProspectusDialog />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {capabilities.map((capability) => (
            <CapabilityBlock key={capability.title} {...capability} />
          ))}
        </div>
      </div>
    </Section>
  );
}
