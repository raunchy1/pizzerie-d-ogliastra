import type { Metadata } from "next";
import { business } from "@/data/business";
import { siteConfig } from "@/data/seo";

export const metadata: Metadata = {
  title: "Termini e Condizioni",
  alternates: { canonical: `${siteConfig.url}/termini` },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-2xl px-6 py-32 md:py-40">
      <p className="label-caps text-copper">Legale</p>
      <h1 className="display-md mt-3">Termini e Condizioni</h1>
      <div className="mt-12 space-y-8 text-sm leading-relaxed text-muted-fg">
        <section>
          <h2 className="font-display text-xl text-charcoal">Uso del sito</h2>
          <p className="mt-3">Il sito è gestito da {business.fullName}. L&apos;uso implica l&apos;accettazione dei presenti termini.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-charcoal">Prenotazioni</h2>
          <p className="mt-3">Le prenotazioni online sono soggette a conferma telefonica o via WhatsApp.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-charcoal">Prezzi</h2>
          <p className="mt-3">I prezzi sul sito sono orientativi. Il menu definitivo è quello disponibile presso il locale.</p>
        </section>
      </div>
    </article>
  );
}