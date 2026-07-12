"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Flame, Leaf } from "lucide-react";
import { TextReveal } from "@/components/motion/text-reveal";
import { SlotImage } from "@/components/ui/slot-image";
import { featuredPizzas } from "@/data/menu";
import { getSlot, type ImageSlotId } from "@/data/images";
import { Button } from "@/components/ui/button";

const pizzaImages: ImageSlotId[] = ["pizza-signature", "pizza", "hero"];

export function SignaturePizzas() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start", dragFree: true });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="overflow-hidden bg-cream py-20 md:py-32 lg:py-48">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex items-end justify-between gap-6">
          <div>
            <TextReveal>
              <p className="label-caps text-copper">Le signature</p>
              <h2 className="display-md mt-3">Pizze della casa</h2>
            </TextReveal>
          </div>
          <div className="hidden gap-2 md:flex">
            <button onClick={scrollPrev} className="flex h-12 w-12 items-center justify-center border border-charcoal/15 transition-colors hover:border-copper" aria-label="Precedente">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button onClick={scrollNext} className="flex h-12 w-12 items-center justify-center border border-charcoal/15 transition-colors hover:border-copper" aria-label="Successivo">
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-16 overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {featuredPizzas.map((pizza, i) => (
              <motion.div
                key={pizza.id}
                className="min-w-0 flex-[0_0_85%] sm:flex-[0_0_45%] lg:flex-[0_0_32%]"
                whileHover={{ y: -6 }}
              >
                <div className="group relative overflow-hidden bg-stone/40 transition-colors hover:bg-stone/70">
                  <SlotImage
                    slot={getSlot(pizzaImages[i % pizzaImages.length])}
                    className="aspect-[4/3]"
                  />
                  <div className="p-8">
                  <span className="label-caps text-muted-fg">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display mt-4 text-3xl font-light">{pizza.name}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-fg">{pizza.description}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {pizza.tags?.map((tag) => (
                      <span key={tag} className="flex items-center gap-1 border border-charcoal/10 px-2 py-1 text-xs">
                        {tag === "piccante" && <Flame className="h-3 w-3 text-terracotta" />}
                        {tag === "vegetariana" && <Leaf className="h-3 w-3 text-olive" />}
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex items-end justify-between">
                    <motion.span
                      className="font-display text-4xl text-copper"
                      whileHover={{ scale: 1.05 }}
                    >
                      €{pizza.price}
                    </motion.span>
                  </div>
                  <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-copper transition-all duration-500 group-hover:w-full" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link href="/menu">
            <Button variant="outline" size="lg">Esplora il menu completo</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}