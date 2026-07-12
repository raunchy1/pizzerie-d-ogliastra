"use client";

import { TextReveal } from "@/components/motion/text-reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/data/faq";

export function FaqSection() {
  return (
    <section className="bg-cream py-20 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[900px] px-6 md:px-10">
        <TextReveal className="text-center">
          <p className="label-caps text-copper">FAQ</p>
          <h2 className="display-md mt-3">Domande frequenti</h2>
        </TextReveal>

        <div className="mt-16">
          <Accordion type="single" collapsible>
            {faqItems.map((item, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border-charcoal/10">
                <AccordionTrigger className="font-display text-left text-lg font-light hover:text-copper">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-fg leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}