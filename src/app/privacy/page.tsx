import type { Metadata } from "next";
import { business } from "@/data/business";
import { siteConfig } from "@/data/seo";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: `${siteConfig.url}/privacy` },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl px-6 py-32 md:py-40">
      <p className="label-caps text-copper">Legale</p>
      <h1 className="display-md mt-3">Privacy Policy</h1>
      <div className="mt-12 space-y-8 text-sm leading-relaxed text-muted-fg">
        <section>
          <h2 className="font-display text-xl text-charcoal">Titolare</h2>
          <p className="mt-3">{business.fullName}, {business.address.full}</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-charcoal">Dati raccolti</h2>
          <p className="mt-3">Nome, telefono, email e dati di prenotazione tramite i moduli del sito.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-charcoal">Diritti</h2>
          <p className="mt-3">Ai sensi del GDPR, potete richiedere accesso, rettifica o cancellazione scrivendo a {business.email}.</p>
        </section>
      </div>
    </article>
  );
}