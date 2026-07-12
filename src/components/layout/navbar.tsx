"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useReservation } from "@/providers/reservation-provider";
import { getSlot } from "@/data/images";
import { SlotImage } from "@/components/ui/slot-image";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/#storia", label: "Storia" },
  { href: "/menu", label: "Menu" },
  { href: "/galleria", label: "Galleria" },
  { href: "/recensioni", label: "Recensioni" },
  { href: "/contatti", label: "Contatti" },
];

const megaLinks = [
  { href: "/menu", label: "Il Menu", desc: "Pizze, antipasti, dolci" },
  { href: "/galleria", label: "Galleria", desc: "Atmosfera e sapori" },
  { href: "/#forno", label: "Il Forno", desc: "Legna e tradizione" },
  { href: "/recensioni", label: "Recensioni", desc: "Voci dei nostri ospiti" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const pathname = usePathname();
  const { open: openReservation } = useReservation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const overHero = pathname === "/" && !scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          "pt-[env(safe-area-inset-top)]",
          scrolled
            ? "glass-light border-b border-charcoal/5 py-0 shadow-sm"
            : overHero
              ? "border-b border-cream/15 bg-charcoal/70 py-2 shadow-lg backdrop-blur-xl"
              : "bg-cream/90 py-2 shadow-sm backdrop-blur-md"
        )}
      >
        <nav className="mx-auto flex h-14 max-w-[1600px] items-center justify-between px-4 sm:h-16 sm:px-6 md:px-10 lg:h-20">
          <Link href="/" className="group relative z-10">
            <span
              className={cn(
                "label-caps transition-colors",
                overHero ? "text-cream/75 group-hover:text-gold" : "text-muted-fg group-hover:text-copper"
              )}
            >
              Tertenia · Sardegna
            </span>
            <p
              className={cn(
                "font-display text-xl font-light tracking-tight md:text-2xl",
                overHero ? "text-cream" : "text-charcoal"
              )}
            >
              d&apos;Ogliastra
            </p>
          </Link>

          <div className="hidden items-center gap-10 lg:flex">
            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                className={cn(
                  "label-caps transition-colors",
                  overHero ? "text-cream/90 hover:text-gold" : "text-muted-fg hover:text-charcoal"
                )}
              >
                Esplora
              </button>
              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.3 }}
                    className="absolute -left-8 top-full pt-4"
                  >
                    <div className="glass-light flex w-[520px] overflow-hidden shadow-2xl">
                      <div className="relative h-48 w-48 shrink-0">
                        <SlotImage slot={getSlot("pizza")} />
                      </div>
                      <div className="grid flex-1 grid-cols-2 gap-px bg-charcoal/5 p-6">
                        {megaLinks.map((l) => (
                          <Link
                            key={l.href}
                            href={l.href}
                            className="group flex flex-col justify-center p-3 transition-colors hover:bg-stone/50"
                          >
                            <span className="flex items-center gap-1 text-sm font-medium">
                              {l.label}
                              <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                            </span>
                            <span className="text-xs text-muted-fg">{l.desc}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {links.slice(2).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "label-caps transition-colors",
                  pathname === l.href
                    ? overHero ? "text-gold" : "text-copper"
                    : overHero
                      ? "text-cream/90 hover:text-cream"
                      : "text-muted-fg hover:text-charcoal"
                )}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant={overHero ? "copper" : "default"}
              size="sm"
              className="hidden md:inline-flex"
              onClick={openReservation}
            >
              Prenota
            </Button>
            <button
              onClick={() => setMenuOpen(true)}
              className={cn(
                "touch-target flex h-11 w-11 items-center justify-center lg:hidden",
                overHero ? "text-cream" : "text-charcoal"
              )}
              aria-label="Menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-charcoal"
          >
            <div className="flex h-full flex-col px-8 py-8">
              <div className="flex justify-end">
                <button onClick={() => setMenuOpen(false)} aria-label="Chiudi">
                  <X className="h-6 w-6 text-cream" />
                </button>
              </div>
              <nav className="flex flex-1 flex-col justify-center gap-2">
                {links.map((l, i) => (
                  <motion.div
                    key={l.href}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <Link
                      href={l.href}
                      className="font-display block py-3 text-4xl font-light text-cream hover:text-gold"
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <Button variant="copper" size="lg" onClick={() => { setMenuOpen(false); openReservation(); }}>
                Prenota un tavolo
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}