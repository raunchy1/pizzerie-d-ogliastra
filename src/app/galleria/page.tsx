import type { Metadata } from "next";
import { GalleryLightbox } from "@/components/gallery/gallery-lightbox";
import { getBreadcrumbJsonLd, siteConfig } from "@/data/seo";

export const metadata: Metadata = {
  title: "Galleria",
  description: "Galleria fotografica della Pizzeria d'Ogliastra — atmosfera, pizze, cucina e team a Tertenia.",
  alternates: { canonical: `${siteConfig.url}/galleria` },
};

export default function GalleryPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getBreadcrumbJsonLd([{ name: "Home", url: siteConfig.url }, { name: "Galleria", url: `${siteConfig.url}/galleria` }])) }} />
      <section className="bg-charcoal pt-32 pb-12 text-cream md:pt-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <p className="label-caps text-gold/60">Galleria</p>
          <h1 className="display-lg mt-3">Ogni scatto,<br />un momento</h1>
          <p className="mt-6 max-w-md text-cream/45">Pizze, cucina e sapori della casa — direttamente dal nostro Instagram.</p>
        </div>
      </section>
      <section className="bg-charcoal pb-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <GalleryLightbox />
        </div>
      </section>
    </>
  );
}