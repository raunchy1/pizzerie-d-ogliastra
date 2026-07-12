"use client";

import { MapPin, Clock, Phone, Navigation } from "lucide-react";
import { TextReveal } from "@/components/motion/text-reveal";
import { business, openingHours } from "@/data/business";
import { Button } from "@/components/ui/button";

export function Location() {
  const mapsDir = `https://www.google.com/maps/dir/?api=1&destination=${business.coordinates.lat},${business.coordinates.lng}`;

  return (
    <section className="bg-cream py-20 md:py-32 lg:py-48">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="broken-grid gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <TextReveal>
              <p className="label-caps text-copper">Dove siamo</p>
              <h2 className="display-md mt-3">
                Tertenia,
                <br />
                cuore dell&apos;Ogliastra
              </h2>
            </TextReveal>

            <div className="mt-12 space-y-8">
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-copper" />
                <div>
                  <p className="text-sm font-medium">Indirizzo</p>
                  <p className="mt-1 text-muted-fg">{business.address.full}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-copper" />
                <div>
                  <p className="text-sm font-medium">Telefono</p>
                  <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="mt-1 text-muted-fg hover:text-copper">
                    {business.phone}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-copper" />
                <div>
                  <p className="text-sm font-medium">Orari</p>
                  <div className="mt-2 space-y-1">
                    {openingHours.map((h) => (
                      <p key={h.day} className={`text-sm ${h.closed ? "text-muted-fg/40" : "text-muted-fg"}`}>
                        {h.day} — {h.hours}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <a href={mapsDir} target="_blank" rel="noopener noreferrer" className="mt-10 inline-block">
              <Button variant="copper" className="gap-2">
                <Navigation className="h-4 w-4" />
                Ottieni indicazioni
              </Button>
            </a>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[500px]">
              <iframe
                title="Mappa"
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d${business.coordinates.lng}!3d${business.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM!5e0!3m2!1sit!2sit!4v1!5m2!1sit!2sit`}
                className="absolute inset-0 h-full w-full border-0 grayscale-[20%]"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}