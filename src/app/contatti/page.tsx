import type { Metadata } from "next";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { ReservationForm } from "@/components/forms/reservation-form";
import { business, openingHours } from "@/data/business";
import { getBreadcrumbJsonLd, siteConfig } from "@/data/seo";
import { Button } from "@/components/ui/button";
import { FacebookIcon } from "@/components/icons/facebook";
import { InstagramIcon } from "@/components/icons/instagram";

export const metadata: Metadata = {
  title: "Contatti",
  description: "Contatta Pizzeria d'Ogliastra a Tertenia. Tel +39 324 927 8017. Prenotazioni e informazioni.",
  alternates: { canonical: `${siteConfig.url}/contatti` },
};

export default function ContactPage() {
  const wa = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent("Buonasera! Vorrei informazioni.")}`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getBreadcrumbJsonLd([{ name: "Home", url: siteConfig.url }, { name: "Contatti", url: `${siteConfig.url}/contatti` }])) }} />
      <section className="bg-cream pt-32 md:pt-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <p className="label-caps text-copper">Contatti</p>
          <h1 className="display-lg mt-3">Parliamo</h1>
        </div>
      </section>

      <section className="bg-cream pb-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="broken-grid gap-y-16">
            <div className="col-span-12 lg:col-span-4 space-y-10">
              <div className="flex gap-4">
                <MapPin className="h-5 w-5 shrink-0 text-copper" />
                <div>
                  <p className="text-sm font-medium">Indirizzo</p>
                  <p className="mt-1 text-muted-fg">{business.address.full}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="h-5 w-5 shrink-0 text-copper" />
                <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="text-muted-fg hover:text-copper">{business.phone}</a>
              </div>
              <div className="flex gap-4">
                <Clock className="h-5 w-5 shrink-0 text-copper" />
                <div className="space-y-1">
                  {openingHours.map((h) => (
                    <p key={h.day} className={`text-sm ${h.closed ? "text-muted-fg/40" : "text-muted-fg"}`}>{h.day} — {h.hours}</p>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={wa} target="_blank" rel="noopener noreferrer">
                  <Button variant="copper" className="gap-2"><MessageCircle className="h-4 w-4" />WhatsApp</Button>
                </a>
                {business.social.instagram && (
                  <a href={business.social.instagram} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="gap-2"><InstagramIcon className="h-4 w-4" />Instagram</Button>
                  </a>
                )}
                {business.social.facebook && (
                  <a href={business.social.facebook} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="gap-2"><FacebookIcon className="h-4 w-4" />Facebook</Button>
                  </a>
                )}
              </div>
            </div>

            <div className="col-span-12 lg:col-span-7 lg:col-start-6">
              <div className="relative aspect-[16/10] overflow-hidden">
                <iframe
                  title="Mappa"
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d${business.coordinates.lng}!3d${business.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM!5e0!3m2!1sit!2sit!4v1!5m2!1sit!2sit`}
                  className="absolute inset-0 h-full w-full border-0 grayscale-[15%]"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          <div className="mt-24 grid gap-16 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-light">Prenotazione</h2>
              <div className="mt-8"><ReservationForm /></div>
            </div>
            <div>
              <h2 className="font-display text-3xl font-light">Messaggio</h2>
              <div className="mt-8"><ContactForm /></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}