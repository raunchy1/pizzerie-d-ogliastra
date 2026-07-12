"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextReveal } from "@/components/motion/text-reveal";
import { SlotImage } from "@/components/ui/slot-image";
import { getSlot } from "@/data/images";

gsap.registerPlugin(ScrollTrigger);

export function Oven() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const glow = glowRef.current;
    if (!section || !glow) return;

    const ctx = gsap.context(() => {
      gsap.to(glow, {
        opacity: 0.6,
        scale: 1.2,
        scrollTrigger: {
          trigger: section,
          start: "top 60%",
          end: "bottom 40%",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="forno" ref={sectionRef} className="relative min-h-[80vh] overflow-hidden bg-charcoal">
      <div className="absolute inset-0">
        <SlotImage slot={getSlot("wood-fire")} className="h-full w-full opacity-60" sizes="100vw" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/70 to-transparent" />

      <div
        ref={glowRef}
        className="pointer-events-none absolute left-1/4 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-terracotta/20 blur-[120px] opacity-20"
      />

      <div className="relative z-10 mx-auto flex min-h-[80vh] max-w-[1600px] items-center px-4 py-20 sm:px-6 sm:py-32 md:px-10">
        <div className="max-w-xl">
          <TextReveal>
            <p className="label-caps text-terracotta/80">Il forno a legna</p>
          </TextReveal>
          <TextReveal delay={0.1}>
            <h2 className="display-lg mt-4 text-cream">
              Il fuoco
              <br />
              <em className="font-light italic text-gold">che dà anima</em>
            </h2>
          </TextReveal>
          <TextReveal delay={0.2}>
            <p className="mt-8 text-base leading-[1.8] text-cream/50">
              La legna scoppietta, il calore avvolge l&apos;impasto. In pochi minuti,
              la pizza esce dorata — croccante sotto, soffice dentro. È la magia
              che nessun forno elettrico potrà mai replicare.
            </p>
          </TextReveal>

          <div className="mt-12 flex gap-8">
            <div>
              <p className="font-display text-5xl text-gold">400°</p>
              <p className="label-caps mt-2 text-cream/40">Temperatura</p>
            </div>
            <div>
              <p className="font-display text-5xl text-gold">90s</p>
              <p className="label-caps mt-2 text-cream/40">Cottura</p>
            </div>
            <div>
              <p className="font-display text-5xl text-gold">48h</p>
              <p className="label-caps mt-2 text-cream/40">Lievitazione</p>
            </div>
          </div>
        </div>

        <div className="absolute right-6 top-1/2 hidden w-72 -translate-y-1/2 overflow-hidden lg:block xl:right-16 xl:w-96">
          <SlotImage slot={getSlot("oven")} className="aspect-[3/4] shadow-2xl" />
        </div>
      </div>
    </section>
  );
}