import type { MetadataRoute } from "next";
import { absoluteUrl, SITE_LAST_MODIFIED } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
      images: [absoluteUrl("/images/home-hero.jpg")],
    },
    {
      url: absoluteUrl("/industries"),
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [absoluteUrl("/images/office-showroom-solar-display.jpg")],
    },
    {
      url: absoluteUrl("/energy"),
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [absoluteUrl("/images/energy-hero-substation.jpg")],
    },
    {
      url: absoluteUrl("/maintenance"),
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [absoluteUrl("/images/maintenance-plant-dusk.jpg")],
    },
    {
      url: absoluteUrl("/carbon"),
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [absoluteUrl("/images/carbon-hero-landscape.jpg")],
    },
    {
      url: absoluteUrl("/contact"),
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [absoluteUrl("/images/contact-hero-hq.jpg")],
    },
  ];
}
