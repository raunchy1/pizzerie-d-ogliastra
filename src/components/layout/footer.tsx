"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/icons/instagram";
import { business, openingHours } from "@/data/business";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { useReservation } from "@/providers/reservation-provider";
import { FacebookIcon } from "@/components/icons/facebook";

const nav = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/galleria", label: "Galleria" },
  { href: "/recensioni", label: "Recensioni" },
  { href: "/contatti", label: "Contatti" },
];

export function Footer() {
  const { open } = useReservation();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10">
        <div className="broken-grid gap-y-16">
          <div className="col-span-12 lg:col-span-5">
            <p className="font-display text-5xl font-light md:text-6xl">
              Pizzeria
              <br />
              <span className="text-gradient">d&apos;Ogliastra</span>
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/45">
              {business.description}
            </p>
            <motion.button
              whileHover={{ x: 4 }}
              onClick={open}
              className="label-caps mt-8 flex items-center gap-2 text-gold transition-colors hover:text-cream"
            >
              Prenota un tavolo
              <ArrowUpRight className="h-4 w-4" />
            </motion.button>
          </div>

          <div className="col-span-6 lg:col-span-2 lg:col-start-7">
            <p className="label-caps text-cream/40">Navigazione</p>
            <ul className="mt-6 space-y-3">
              {nav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-cream/60 transition-colors hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-6 lg:col-span-2">
            <p className="label-caps text-cream/40">Orari</p>
            <ul className="mt-6 space-y-2">
              {openingHours.map((h) => (
                <li key={h.day} className={`text-sm ${h.closed ? "text-cream/25" : "text-cream/60"}`}>
                  {h.short} {h.hours}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 lg:col-span-3">
            <p className="label-caps text-cream/40">Newsletter</p>
            <p className="mt-4 text-sm text-cream/45">Novità dal forno, direttamente nella tua inbox.</p>
            <div className="mt-6">
              <NewsletterForm dark />
            </div>
            <div className="mt-8 flex gap-4">
              {business.social.instagram && (
                <a href={business.social.instagram} target="_blank" rel="noopener noreferrer" className="text-cream/40 hover:text-gold" aria-label="Instagram">
                  <InstagramIcon className="h-5 w-5" />
                </a>
              )}
              {business.social.facebook && (
                <a href={business.social.facebook} target="_blank" rel="noopener noreferrer" className="text-cream/40 hover:text-gold" aria-label="Facebook">
                  <FacebookIcon className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 md:flex-row">
          <p className="text-xs text-cream/30">
            © {year} {business.fullName}
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-cream/30 hover:text-cream/60">Privacy</Link>
            <Link href="/termini" className="text-xs text-cream/30 hover:text-cream/60">Termini</Link>
          </div>
          <p className="text-xs text-cream/30">{business.address.street}, {business.address.city}</p>
        </div>
      </div>
    </footer>
  );
}