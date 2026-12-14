import type { Metadata } from "next";
import { Newsreader, Archivo } from "next/font/google";
import "./globals.css";
import { layoutFlags, site } from "@/lib/site";
import { localBusinessSchema } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { Analytics } from "@/components/site/analytics";
import { CookieBanner } from "@/components/site/cookie-banner";
import { InteractionTracker } from "@/components/site/interaction-tracker";
import { TopBar } from "@/components/layout/top-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HideOnLanding } from "@/components/layout/hide-on-landing";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "AJP Contractor Ltd — Rendering & Brickwork Specialists",
    template: "%s | AJP Contractor Ltd",
  },
  description:
    "Professional rendering and selected brickwork across Cheshire, South Manchester, Liverpool, Wirral, Wigan and North Wales — delivered with clear communication and genuine attention to detail from first enquiry through to completion.",
  keywords: [
    "rendering",
    "silicone render",
    "monocouche render",
    "smooth render",
    "brickwork",
    "boundary walls",
    "Cheshire",
    "South Manchester",
    "North West",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "AJP Contractor Ltd — Rendering & Brickwork Specialists",
    description:
      "Specialist rendering and brickwork across Cheshire, South Manchester and the North West.",
    url: site.url,
    siteName: "AJP Contractor Ltd",
    locale: "en_GB",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-body">
        {/* Business entity — emitted once; per-page schemas reference it. */}
        <JsonLd data={localBusinessSchema()} />
        {/* The ads landing pages (/quote/*) carry their own header and footer. */}
        <HideOnLanding>
          {layoutFlags.showTopBar && <TopBar />}
          <Header />
        </HideOnLanding>
        {children}
        <HideOnLanding>
          <Footer />
        </HideOnLanding>
        <Analytics />
        <InteractionTracker />
        <CookieBanner />
      </body>
    </html>
  );
}
