import type { Metadata, Viewport } from "next";
import { Fraunces, Jost } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { LenisProvider } from "@/components/layout/LenisProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { StickyMobileBar } from "@/components/layout/StickyMobileBar";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: `${siteConfig.fullBrandName} Bangalore | Hair, Eyelash & Nail Extensions`,
    template: `%s | ${siteConfig.fullBrandName} Bangalore`,
  },
  description: siteConfig.description,
  keywords: [
    "HEN Salon Bangalore",
    "hair extensions Bangalore",
    "Remy human hair extensions Kalyan Nagar",
    "eyelash extensions Bangalore",
    "nail extensions Banashankari",
    "Korean colour analysis Bangalore",
    "permanent makeup Bangalore",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.domain,
    siteName: siteConfig.fullBrandName,
    title: `${siteConfig.fullBrandName} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#2A1520",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-plum pb-24 md:pb-0">
        <LocalBusinessJsonLd />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-plum"
        >
          Skip to main content
        </a>
        <LenisProvider>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <StickyMobileBar />
        </LenisProvider>
      </body>
    </html>
  );
}
