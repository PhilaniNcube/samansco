import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { GoogleTagManager } from "@next/third-parties/google";
import { Inter, Space_Grotesk } from "next/font/google";
import { GtmPageView } from "@/components/gtm-page-view";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { GTM_ID } from "@/lib/gtm";
import {
  buildOrganizationGraphJsonLd,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  GOOGLE_SITE_VERIFICATION,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Samansco Group · The Future of Power, Delivered.",
    template: "%s · Samansco Group",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Renewable Energy",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  keywords: [
    "Samansco Group",
    "Samansco Zimbabwe",
    "renewable energy Zimbabwe",
    "solar EPC Zimbabwe",
    "commercial solar Zimbabwe",
    "power purchase agreements Zimbabwe",
    "SAPP electricity trading",
    "solar operations and maintenance",
    "SCADA solar monitoring",
    "I-RECs Zimbabwe",
    "verified carbon credits Zimbabwe",
    "ZERA licensed utility operator",
  ],
  verification: {
    google: GOOGLE_SITE_VERIFICATION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_ZW",
    url: "/",
    siteName: SITE_NAME,
    title: "Samansco Group · The Future of Power, Delivered.",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: DEFAULT_OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Samansco Group · The Future of Power, Delivered.",
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      {GTM_ID ? <GoogleTagManager gtmId={GTM_ID} /> : null}
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <JsonLd data={buildOrganizationGraphJsonLd()} />
        {GTM_ID ? (
          <Suspense fallback={null}>
            <GtmPageView />
          </Suspense>
        ) : null}
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
