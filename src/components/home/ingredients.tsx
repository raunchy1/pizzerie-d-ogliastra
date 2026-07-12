"use client";

import { motion } from "framer-motion";
import { TextReveal } from "@/components/motion/text-reveal";
import { ImageReveal } from "@/components/motion/image-reveal";
import { SlotImage } from "@/components/ui/slot-image";
import { getSlot } from "@/data/images";

const items = [
  { name: "Farina selezionata", origin: "Macinata a pietra" },
  { name: "Pomodoro San Marzano", origin: "DOP" },
  { name: "Fior di latte", origin: "Fresco ogni giorno" },
  { name: "Olio EVO sardo", origin: "Spremitura a freddo" },
  { name: "Pecorino stagionato", origin: "Ogliastra" },
  { name: "Basilico fresco", origin: "Di stagione" },
];

export function Ingredients() {
  return (
    <section className="bg-cream py-20 md:py-32 lg:py-48">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="broken-grid gap-y-16">
          <div className="col-span-12 lg:col-span-6">
            <ImageReveal direction="left">
              <SlotImage slot={getSlot("ingredients")} className="aspect-[5/4] md:aspect-[4/3]" />
            </ImageReveal>
          </div>

          <div className="col-span-12 flex flex-col justify-center lg:col-span-5 lg:col-start-8">
            <TextReveal>
              <p className="label-caps text-copper">Materie prime</p>
              <h2 className="display-md mt-4">
                Solo ciò che
                <br />
                merita il forno
              </h2>
            </TextReveal>
            <TextReveal delay={0.15}>
              <p className="mt-6 text-muted-fg leading-relaxed">
                Ogni ingrediente racconta un territorio. Dalla farina all&apos;olio,
                dalla mozzarella al pecorino sardo — nulla è casuale.
              </p>
            </TextReveal>

            <div className="mt-10 space-y-3">
              {items.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ x: 8 }}
                  className="group flex items-baseline justify-between border-b border-charcoal/8 py-4"
                >
                  <span className="font-display text-lg">{item.name}</span>
                  <span className="text-xs text-muted-fg transition-colors group-hover:text-copper">
                    {item.origin}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}