"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SlotImage } from "@/components/ui/slot-image";
import { ReservationForm } from "@/components/forms/reservation-form";
import { getSlot } from "@/data/images";
import { business, ratings } from "@/data/business";
import { useReservation } from "@/providers/reservation-provider";
import { gsap } from "gsap";

const floatingItems = ["🌿", "🍅", "🧀", "🫒"];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const bgX = useTransform(smoothX, [-0.5, 0.5], ["-2%", "2%"]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], ["-2%", "2%"]);
  const [counters, setCounters] = useState({ rating: 0, reviews: 0 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
      mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const obj = { r: 0, rev: 0 };
    gsap.to(obj, {
      r: ratings.google.score,
      rev: ratings.google.count,
      duration: 2,
      delay: 1.2,
      ease: "power2.out",
      onUpdate: () => setCounters({ rating: obj.r, reviews: Math.round(obj.rev) }),
    });
  }, []);

  const { open } = useReservation();

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen-safe overflow-x-hidden bg-charcoal noise lg:h-screen-safe lg:overflow-hidden"
    >
      <motion.div style={{ x: bgX, y: bgY }} className="absolute inset-0 min-h-full lg:inset-[-4%]">
        <SlotImage
          slot={getSlot("hero")}
          className="h-full min-h-full w-full"
          sizes="100vw"
          imgClassName="object-cover object-center scale-105"
          unoptimized
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/92 via-charcoal/55 to-charcoal/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-charcoal/50" />
      <div className="absolute inset-y-0 right-0 w-full max-w-xl bg-gradient-to-l from-charcoal/75 via-charcoal/35 to-transparent lg:max-w-2xl" />

      {/* Animated blobs */}
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-copper/10 blur-[100px] animate-blob" />
      <div className="pointer-events-none absolute -right-20 bottom-1/3 h-80 w-80 rounded-full bg-gold/10 blur-[80px] animate-blob" style={{ animationDelay: "-4s" }} />

      {/* Floating ingredients — desktop only for performance */}
      {floatingItems.map((item, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute hidden text-2xl opacity-20 md:block md:text-3xl"
          style={{
            left: `${15 + i * 20}%`,
            top: `${20 + (i % 2) * 30}%`,
          }}
          animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
        >
          {item}
        </motion.span>
      ))}

      <div className="relative z-10 flex flex-col gap-8 px-4 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-[calc(4.5rem+env(safe-area-inset-top))] sm:gap-10 sm:px-6 sm:pb-10 md:px-10 lg:h-full lg:justify-between lg:gap-0 lg:px-16 lg:pb-8 lg:pt-[calc(5.5rem+env(safe-area-inset-top))]">
        <div className="broken-grid lg:flex-1 lg:items-end">
          {/* Editorial headline — cols 1-7 */}
          <div className="col-span-12 flex flex-col lg:col-span-7 lg:justify-end">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="label-caps mb-4 text-gold/80 sm:mb-6"
            >
              {business.address.city} · {business.address.region}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="display-xl text-cream"
            >
              Pizzeria
              <br />
              <em className="text-gradient not-italic">d&apos;Ogliastra</em>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-4 max-w-md text-base leading-relaxed text-cream/60 sm:mt-6 md:text-lg"
            >
              {business.tagline}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="mt-6 flex flex-wrap gap-3 sm:mt-8 sm:gap-4"
            >
              <Button variant="copper" size="lg" onClick={open}>
                Prenota
              </Button>
              <Button variant="outline" size="lg" className="border-cream/30 text-cream hover:border-gold hover:text-gold" asChild>
                <a href="#storia">Scopri</a>
              </Button>
            </motion.div>
          </div>

          {/* Glass reservation card — cols 8-12 */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="col-span-12 lg:col-span-5 lg:col-start-8"
            id="prenota-rapida"
          >
            <div className="rounded-sm border border-charcoal/10 bg-cream p-5 shadow-2xl sm:p-6 md:p-8">
              <p className="label-caps mb-2 text-copper">Prenotazione rapida</p>
              <p className="font-display mb-4 text-xl font-light text-charcoal sm:mb-5 sm:text-2xl">Il tuo tavolo</p>
              <ReservationForm compact />
            </div>
          </motion.div>
        </div>

        {/* Stats bar — desktop only (saves space on mobile) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="hidden items-end justify-between border-t border-cream/10 pt-6 md:flex"
        >
          <div className="flex gap-6 sm:gap-10 md:gap-16">
            <div>
              <p className="font-display text-2xl text-cream sm:text-3xl md:text-4xl">
                {counters.rating.toFixed(1)}
              </p>
              <p className="label-caps mt-1 text-cream/40">Google</p>
            </div>
            <div>
              <p className="font-display text-2xl text-cream sm:text-3xl md:text-4xl">
                {counters.reviews}+
              </p>
              <p className="label-caps mt-1 text-cream/40">Recensioni</p>
            </div>
            <div className="hidden md:block">
              <p className="font-display text-3xl text-cream">18:30</p>
              <p className="label-caps mt-1 text-cream/40">Apertura</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-gold">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-gold" />
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-1/2 z-10 hidden -translate-x-1/2 sm:flex"
      >
        <a href="#storia" className="flex flex-col items-center gap-2 text-cream/40 transition-colors hover:text-cream">
          <span className="label-caps">Scorri</span>
          <ArrowDown className="h-4 w-4" />
        </a>
      </motion.div>
    </section>
  );
}