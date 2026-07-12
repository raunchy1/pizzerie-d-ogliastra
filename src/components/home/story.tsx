"use client";

import { TextReveal } from "@/components/motion/text-reveal";
import { ImageReveal } from "@/components/motion/image-reveal";
import { SlotImage } from "@/components/ui/slot-image";
import { getSlot } from "@/data/images";

export function Story() {
  return (
    <section id="storia" className="relative bg-cream py-20 md:py-32 lg:py-48">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="broken-grid items-center gap-y-16">
          <div className="col-span-12 lg:col-span-5 lg:col-start-2">
            <TextReveal>
              <p className="label-caps text-copper">La storia</p>
            </TextReveal>
            <TextReveal delay={0.1}>
              <h2 className="display-md mt-4">
                Dove ogni sera
                <br />
                <em className="font-light italic">prende vita</em>
                <br />
                un rituale
              </h2>
            </TextReveal>
            <TextReveal delay={0.2}>
              <p className="mt-8 max-w-md text-base leading-[1.8] text-muted-fg">
                Nel cuore di Tertenia, André e Miry hanno creato un luogo dove la pizza
                non è soltanto cibo — è convivialità, tradizione, memoria. Ogni impasto
                nasce dalla pazienza. Ogni cottura dal rispetto del fuoco.
              </p>
            </TextReveal>
            <TextReveal delay={0.3}>
              <p className="mt-6 max-w-md text-base leading-[1.8] text-muted-fg">
                L&apos;Ogliastra entra nel forno con i suoi sapori: pecorino, salsiccia sarda,
                olio d&apos;oliva. E ne esce qualcosa che sa di casa — per chi vive qui,
                e per chi passa di viaggio.
              </p>
            </TextReveal>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-7">
            <ImageReveal direction="right">
              <div className="relative">
                <SlotImage slot={getSlot("atmosphere")} className="aspect-[3/4] md:aspect-[4/5]" />
                <div className="absolute -bottom-8 -left-8 hidden h-48 w-36 overflow-hidden md:block">
                  <ImageReveal direction="up">
                    <SlotImage slot={getSlot("detail")} className="h-full w-full shadow-2xl" />
                  </ImageReveal>
                </div>
              </div>
            </ImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}