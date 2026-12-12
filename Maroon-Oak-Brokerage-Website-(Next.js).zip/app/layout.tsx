import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Texas Personal & Business Insurance Brokerage`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Maroon Oak Brokerage offers personal and commercial insurance guidance for Texans, including home, auto, general liability, and contractor insurance. Understanding First. Insurance Second.",
  keywords: [
    "Texas independent insurance brokerage",
    "Texas personal insurance",
    "Texas commercial insurance",
    "Texas plumbing insurance",
    "Texas workers compensation insurance",
    "Texas contractor insurance",
    "Texas independent insurance agency",
    "personal insurance Austin",
    "Texas general liability insurance",
    "Texas business insurance",
    "Texas home and auto insurance",
    "Maroon Oak Brokerage",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: `${siteConfig.name} | Independent Insurance Brokerage`,
    description: "Understanding First. Insurance Second.",
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: ["/logo-primary.png"],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: "Understanding First. Insurance Second.",
    images: ["/logo-primary.png"],
  },
  icons: {
    icon: [{ url: "/favicon.png", sizes: "96x96", type: "image/png" }],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Organization/service structured data. Deliberately omits any street address —
// Maroon Oak is a remote brokerage serving clients throughout Texas, so we
// describe the service area rather than a physical location.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "InsuranceAgency",
  name: siteConfig.name,
  description: siteConfig.tagline,
  url: siteConfig.url,
  telephone: siteConfig.phoneTel,
  email: siteConfig.email,
  areaServed: {
    "@type": "State",
    name: "Texas",
  },
  address: {
    "@type": "PostalAddress",
    addressRegion: "TX",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] font-sans lg:pb-0">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-white focus:p-4 focus:text-maroon">Skip to content</a>
        <Header />
        <main id="main-content" className="min-w-0 flex-1">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
