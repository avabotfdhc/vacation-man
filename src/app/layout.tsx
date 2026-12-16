import type { Metadata, Viewport } from "next";
import { Fraunces } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { site } from "@/config/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { organizationLd, websiteLd } from "@/lib/seo";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Vacation Man LLC | Vacation Rentals in Northern Michigan",
    template: "%s | Vacation Man",
  },
  description: site.description,
  applicationName: site.legalName,
  authors: [{ name: site.legalName, url: site.url }],
  creator: site.legalName,
  publisher: site.legalName,
  icons: { icon: [{ url: "/brand/logo.svg", type: "image/svg+xml" }] },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  openGraph: { siteName: site.legalName, locale: "en_US", type: "website" },
  other: { "geo.region": "US-MI", "geo.placename": "Lake, Michigan", ICBM: `${site.geo.lat}, ${site.geo.lng}` },
  ...(site.analytics.googleSiteVerification || site.analytics.bingSiteVerification
    ? {
        verification: {
          ...(site.analytics.googleSiteVerification ? { google: site.analytics.googleSiteVerification } : {}),
          ...(site.analytics.bingSiteVerification ? { other: { "msvalidate.01": site.analytics.bingSiteVerification } } : {}),
        },
      }
    : {}),
};

export const viewport: Viewport = { themeColor: "#0c1d15", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fraunces.variable}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-lantern focus:px-4 focus:py-2 focus:text-night">
          Skip to content
        </a>
        <div className="bg-lantern px-4 py-1.5 text-center text-sm font-medium text-night">
          Opening 2027: Cabins on the Green in Lake, MI.{" "}
          <a href="/#waitlist" className="text-night underline">Join the waitlist</a>
        </div>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <Analytics />
      </body>
    </html>
  );
}
