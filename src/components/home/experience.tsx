"use client";

import { TextReveal } from "@/components/motion/text-reveal";
import { SlotImage } from "@/components/ui/slot-image";
import { getSlot } from "@/data/images";

const moments = [
  { slot: "dining" as const, title: "Dalla cucina", desc: "Antipasti di mare e verdure preparati ogni giorno" },
  { slot: "pizza" as const, title: "Le nostre pizze", desc: "Impasto lievitato, ingredienti freschi, forno a legna" },
  { slot: "ingredients" as const, title: "Misto terra", desc: "Salumi, formaggi e olive dell'Ogliastra" },
];

export function Experience() {
  return (
    <section className="bg-charcoal py-20 text-cream md:py-32 lg:py-48">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <TextReveal>
            <p className="label-caps text-gold/60">L&apos;esperienza</p>
            <h2 className="display-lg mt-3 max-w-xl">
              Non una cena.
              <br />
              Un viaggio.
            </h2>
          </TextReveal>
          <TextReveal delay={0.15}>
            <p className="max-w-sm text-sm leading-relaxed text-cream/50 md:text-right">
              Dall&apos;ingresso al dolce, ogni momento è pensato per farvi sentire accolti —
              con l&apos;autenticità che solo un locale di famiglia sa offrire.
            </p>
          </TextReveal>
        </div>

        <div className="mt-20 grid gap-4 md:grid-cols-12 md:gap-6">
          {moments.map((m, i) => (
            <div
              key={m.slot}
              className={`group relative overflow-hidden ${
                i === 0 ? "md:col-span-7 md:row-span-2" : i === 1 ? "md:col-span-5" : "md:col-span-5"
              }`}
            >
              <SlotImage
                slot={getSlot(m.slot)}
                className={i === 0 ? "aspect-[4/5] md:aspect-auto md:min-h-[560px]" : "aspect-[4/3]"}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 md:p-8">
                <p className="label-caps text-gold/60">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-display mt-2 text-2xl font-light md:text-3xl">{m.title}</h3>
                <p className="mt-2 text-sm text-cream/50">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}