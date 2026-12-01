import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { Footprint } from "@/features/home/components/footprint";
import { GroupHero } from "@/features/home/components/group-hero";
import { HomeEngagement } from "@/features/home/components/home-engagement";
import { MetricStrip } from "@/features/home/components/metric-strip";
import { OperatingCompanies } from "@/features/home/components/operating-companies";
import { ResourceAdvantage } from "@/features/home/components/resource-advantage";
import {
  buildHomePageJsonLd,
  buildPageMetadata,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  SITE_DESCRIPTION,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/",
  title: {
    absolute: "Samansco Group · The Future of Power, Delivered.",
  },
  description: SITE_DESCRIPTION,
  ogImage: DEFAULT_OG_IMAGE,
  ogImageAlt: DEFAULT_OG_IMAGE_ALT,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildHomePageJsonLd()} />
      <GroupHero />
      <MetricStrip />
      <OperatingCompanies />
      <ResourceAdvantage />
      <Footprint />
      <HomeEngagement />
    </>
  );
}
