import type { Metadata } from "next";
import { Star } from "lucide-react";
import { reviewSummary, testimonials } from "@/data/reviews";
import { ratings } from "@/data/business";
import { getBreadcrumbJsonLd, siteConfig } from "@/data/seo";

export const metadata: Metadata = {
  title: "Recensioni",
  description: "Cosa dicono gli ospiti della Pizzeria d'Ogliastra — 4.9 su Google, oltre 160 recensioni.",
  alternates: { canonical: `${siteConfig.url}/recensioni` },
};

export default function ReviewsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getBreadcrumbJsonLd([{ name: "Home", url: siteConfig.url }, { name: "Recensioni", url: `${siteConfig.url}/recensioni` }])) }} />
      <section className="bg-cream pt-32 md:pt-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="broken-grid">
            <div className="col-span-12 lg:col-span-6">
              <p className="label-caps text-copper">Recensioni</p>
              <h1 className="display-lg mt-3">La voce<br />dei nostri ospiti</h1>
            </div>
            <div className="col-span-12 mt-8 lg:col-span-4 lg:col-start-9 lg:mt-0">
              <p className="font-display text-7xl text-copper">{reviewSummary.averageRating}</p>
              <div className="mt-2 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-4 text-sm text-muted-fg">
                Google {ratings.google.score} ({ratings.google.count}) · TripAdvisor {ratings.tripadvisor.score}
              </p>
            </div>
          </div>
          <p className="mt-16 max-w-3xl text-lg leading-relaxed text-muted-fg">{reviewSummary.sentiment}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {reviewSummary.commonCompliments.map((c) => (
              <span key={c} className="label-caps border border-charcoal/10 px-4 py-2 text-muted-fg">{c}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone/40 py-24">
        <div className="mx-auto max-w-[1600px] space-y-0 px-6 md:px-10">
          {testimonials.map((t, i) => (
            <div key={t.id} className="grid gap-6 border-b border-charcoal/8 py-12 md:grid-cols-12">
              <p className="label-caps text-muted-fg md:col-span-2">{String(i + 1).padStart(2, "0")}</p>
              <blockquote className="font-display text-2xl font-light leading-relaxed md:col-span-8 md:text-3xl">
                &ldquo;{t.highlight}&rdquo;
              </blockquote>
              <div className="md:col-span-2 md:text-right">
                <p className="text-sm text-muted-fg">{t.source}</p>
                <div className="mt-2 flex justify-start gap-0.5 md:justify-end">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-3 w-3 fill-gold text-gold" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}