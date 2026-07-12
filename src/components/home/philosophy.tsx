"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextReveal } from "@/components/motion/text-reveal";

gsap.registerPlugin(ScrollTrigger);

const lines = [
  "Impasto a lunga lievitazione.",
  "Ingredienti scelti con cura.",
  "Cottura che rispetta il tempo.",
  "Un morso che resta in memoria.",
];

export function Philosophy() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".phil-line",
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 70%" },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative overflow-hidden bg-stone py-40 md:py-56">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="broken-grid">
          <div className="col-span-12 lg:col-span-4">
            <TextReveal>
              <p className="label-caps text-copper">Filosofia</p>
              <h2 className="display-md mt-4">
                La pizza
                <br />
                come arte
              </h2>
            </TextReveal>
          </div>
          <div ref={containerRef} className="col-span-12 mt-12 lg:col-span-7 lg:col-start-6 lg:mt-0">
            {lines.map((line, i) => (
              <p
                key={i}
                className="phil-line font-display border-b border-charcoal/10 py-6 text-2xl font-light leading-snug md:text-4xl lg:text-5xl"
              >
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}