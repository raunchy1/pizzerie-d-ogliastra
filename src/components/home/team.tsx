"use client";

import { TextReveal } from "@/components/motion/text-reveal";
import { ImageReveal } from "@/components/motion/image-reveal";
import { SlotImage } from "@/components/ui/slot-image";
import { getSlot } from "@/data/images";

export function Team() {
  return (
    <section className="relative bg-charcoal py-20 text-cream md:py-32 lg:py-48">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="broken-grid items-center">
          <div className="col-span-12 order-2 lg:order-1 lg:col-span-6">
            <ImageReveal direction="left">
              <div className="relative">
                <SlotImage slot={getSlot("team")} className="aspect-[3/4]" />
                <div className="absolute -right-6 -top-6 h-32 w-32 overflow-hidden border border-cream/10 md:-right-12 md:-top-12 md:h-48 md:w-48">
                  <SlotImage slot={getSlot("chef")} />
                </div>
              </div>
            </ImageReveal>
          </div>

          <div className="col-span-12 order-1 mb-16 lg:order-2 lg:col-span-5 lg:col-start-8 lg:mb-0">
            <TextReveal>
              <p className="label-caps text-gold/60">I fondatori</p>
            </TextReveal>
            <TextReveal delay={0.1}>
              <h2 className="display-lg mt-4">
                André
                <br />
                <span className="text-gradient">&</span>
                <br />
                Miry
              </h2>
            </TextReveal>
            <TextReveal delay={0.2}>
              <p className="mt-8 text-base leading-[1.8] text-cream/55">
                Due anime, una visione. André e Miry hanno trasformato la passione per la pizza
                in un progetto di vita — un locale dove la qualità non è un dettaglio,
                ma l&apos;essenza stessa di ogni serata.
              </p>
            </TextReveal>
            <TextReveal delay={0.3}>
              <p className="mt-6 text-base leading-[1.8] text-cream/55">
                Vi accolgono come in famiglia, con il sorriso e la dedizione che hanno
                conquistato oltre 160 recensioni entusiaste su Google.
              </p>
            </TextReveal>
          </div>
        </div>
      </div>
    </section>
  );
}