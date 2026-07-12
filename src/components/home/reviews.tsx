"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star } from "lucide-react";
import { TextReveal } from "@/components/motion/text-reveal";
import { reviewSummary, testimonials } from "@/data/reviews";
import { ratings } from "@/data/business";
import Link from "next/link";

export function Reviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 5000, stopOnInteraction: true })]
  );

  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  return (
    <section className="bg-charcoal py-20 text-cream md:py-32 lg:py-48">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="broken-grid items-start">
          <div className="col-span-12 lg:col-span-4">
            <TextReveal>
              <p className="label-caps text-gold/60">Recensioni</p>
              <h2 className="display-md mt-3">
                Voci che
                <br />
                parlano da sole
              </h2>
            </TextReveal>
            <TextReveal delay={0.15}>
              <div className="mt-10">
                <p className="font-display text-6xl text-gold">{reviewSummary.averageRating}</p>
                <div className="mt-2 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="mt-3 text-sm text-cream/40">
                  {ratings.google.count}+ recensioni Google · {ratings.tripadvisor.score} TripAdvisor
                </p>
              </div>
            </TextReveal>
            <TextReveal delay={0.25}>
              <p className="mt-8 text-sm leading-relaxed text-cream/45">
                {reviewSummary.sentiment}
              </p>
            </TextReveal>
            <Link href="/recensioni" className="label-caps mt-6 inline-block text-gold/70 transition-colors hover:text-gold">
              Leggi tutte →
            </Link>
          </div>

          <div className="col-span-12 mt-16 lg:col-span-7 lg:col-start-6 lg:mt-0">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {testimonials.map((t) => (
                  <div key={t.id} className="min-w-0 flex-[0_0_100%] px-4 lg:flex-[0_0_80%]">
                    <blockquote className="border-l-2 border-gold/30 pl-8">
                      <p className="font-display text-2xl font-light leading-relaxed md:text-3xl lg:text-4xl">
                        &ldquo;{t.highlight}&rdquo;
                      </p>
                      <footer className="mt-8 flex items-center gap-4">
                        <span className="label-caps text-cream/40">{t.source}</span>
                        <div className="flex gap-0.5">
                          {Array.from({ length: t.rating }).map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-gold text-gold" />
                          ))}
                        </div>
                      </footer>
                    </blockquote>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 flex justify-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => scrollTo(i)}
                  className="h-1 w-8 bg-cream/20 transition-colors hover:bg-gold"
                  aria-label={`Recensione ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}