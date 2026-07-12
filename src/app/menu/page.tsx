import type { Metadata } from "next";
import { MenuExperience } from "@/components/menu/menu-experience";
import { getBreadcrumbJsonLd, siteConfig } from "@/data/seo";

export const metadata: Metadata = {
  title: "Menu",
  description: "Menu della Pizzeria d'Ogliastra: pizze artigianali, specialità sarde, antipasti, dolci e bevande a Tertenia.",
  alternates: { canonical: `${siteConfig.url}/menu` },
};

export default function MenuPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getBreadcrumbJsonLd([{ name: "Home", url: siteConfig.url }, { name: "Menu", url: `${siteConfig.url}/menu` }])) }} />
      <section className="bg-cream pt-32 pb-8 md:pt-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <p className="label-caps text-copper">Il menu</p>
          <h1 className="display-lg mt-3">Ogni piatto,<br /><em className="font-light italic">una scelta</em></h1>
          <p className="mt-6 max-w-lg text-muted-fg">Prezzi orientativi. Per allergeni e intolleranze, rivolgersi al personale.</p>
        </div>
      </section>
      <MenuExperience />
    </>
  );
}