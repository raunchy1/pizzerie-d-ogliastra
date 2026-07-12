"use client";

import { TextReveal } from "@/components/motion/text-reveal";
import { ReservationForm } from "@/components/forms/reservation-form";
import { SlotImage } from "@/components/ui/slot-image";
import { getSlot } from "@/data/images";

export function ReservationSection() {
  return (
    <section id="prenota" className="relative overflow-hidden bg-stone py-20 md:py-32 lg:py-48">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="broken-grid items-center gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <div className="relative hidden aspect-[3/4] overflow-hidden lg:block">
              <SlotImage slot={getSlot("dining")} />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <TextReveal>
              <p className="label-caps text-copper">Prenotazione</p>
              <h2 className="display-md mt-3">Il tuo tavolo ti aspetta</h2>
            </TextReveal>
            <TextReveal delay={0.1}>
              <p className="mt-6 max-w-md text-muted-fg leading-relaxed">
                Consigliamo la prenotazione nel weekend. Risponderemo al più presto
                per confermare disponibilità.
              </p>
            </TextReveal>
            <div className="mt-10 max-w-md">
              <ReservationForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}