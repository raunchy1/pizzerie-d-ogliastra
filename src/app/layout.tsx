import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ReservationModal } from "@/components/layout/reservation-modal";
import { StickyCta } from "@/components/layout/sticky-cta";
import { FloatingWhatsapp } from "@/components/layout/floating-whatsapp";
import { CookieBanner } from "@/components/layout/cookie-banner";
import { SmoothScrollProvider } from "@/providers/smooth-scroll";
import { ReservationProvider } from "@/providers/reservation-provider";
import { siteConfig, getRestaurantJsonLd } from "@/data/seo";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s · ${siteConfig.shortName}` },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteConfig.url },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f3ed" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1816" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${cormorant.variable} ${manrope.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getRestaurantJsonLd()) }}
        />
      </head>
      <body className="font-sans antialiased overscroll-y-none">
        <SmoothScrollProvider>
          <ReservationProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <ReservationModal />
            <StickyCta />
            <FloatingWhatsapp />
            <CookieBanner />
          </ReservationProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}