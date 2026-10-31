import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";
import { PageTransitionProvider } from "@/components/layout/PageTransitionProvider";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Cursor } from "@/components/ui/Cursor";
import { JsonLd } from "@/components/seo/JsonLd";
import { ogImage } from "@/lib/data";
import { SERVICES, SITE, STATS } from "@/lib/site";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — Interior Designers in Mumbai, Pune & Bengaluru`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: { siteName: SITE.name, type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0f3b3a",
};

const organization = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService", "HomeAndConstructionBusiness"],
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  foundingDate: String(SITE.founded),
  image: ogImage("archLiving").url,
  logo: `${SITE.url}/icon.svg`,
  priceRange: "₹₹₹",
  areaServed: SITE.cities.map((c) => ({ "@type": "City", name: c })),
  aggregateRating: { "@type": "AggregateRating", ratingValue: STATS[3].value, reviewCount: 480 },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Interior design services",
    itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.text } })),
  },
};

// Adds `.js` before first paint (motion allowed only) so pre-reveal states never flash.
const motionFlag = `try{if(matchMedia('(prefers-reduced-motion: no-preference)').matches)document.documentElement.classList.add('js')}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${bodoni.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
        <JsonLd data={organization} />
      </head>
      <body className="min-h-svh bg-ivory text-ink">
        <a href="#main" className="sr-only z-[100] rounded-full bg-teal px-5 py-3 text-sm text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <PageTransitionProvider>
          <Navigation />
          {children}
          <Footer />
          <FloatingContact />
          <Cursor />
        </PageTransitionProvider>
      </body>
    </html>
  );
}
