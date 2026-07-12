"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { imageSlots, type ImageSlotId } from "@/data/images";
import { SlotImage } from "@/components/ui/slot-image";
import { cn } from "@/lib/utils";

const galleryIds = [
  "hero",
  "pizza",
  "pizza-signature",
  "ingredients",
  "desserts",
  "dining",
  "kitchen",
  "atmosphere",
  "detail",
  "oven",
  "wood-fire",
  "chef",
  "team",
] as const satisfies readonly ImageSlotId[];

export function GalleryLightbox() {
  const [active, setActive] = useState<number | null>(null);
  const slots = galleryIds.map((id) => imageSlots[id]);

  const open = (i: number) => setActive(i);
  const close = () => setActive(null);
  const prev = () => setActive((a) => (a !== null ? (a - 1 + slots.length) % slots.length : null));
  const next = () => setActive((a) => (a !== null ? (a + 1) % slots.length : null));

  return (
    <>
      <div className="masonry">
        {slots.map((slot, i) => (
          <motion.button
            key={slot.id}
            onClick={() => open(i)}
            className={cn("masonry-item w-full overflow-hidden", i % 3 === 0 && "md:break-inside-avoid")}
            whileHover={{ scale: 0.98 }}
            layout
          >
            <SlotImage
              slot={slot}
              className={cn(
                slot.aspect === "portrait" && "aspect-[3/4]",
                slot.aspect === "landscape" && "aspect-[4/3]",
                slot.aspect === "square" && "aspect-square",
                slot.aspect === "cinematic" && "aspect-[16/10]"
              )}
            />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/95 p-4"
            onClick={close}
          >
            <button onClick={close} className="absolute right-6 top-6 z-10 text-cream/60 hover:text-cream" aria-label="Chiudi">
              <X className="h-6 w-6" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 z-10 text-cream/40 hover:text-cream md:left-8" aria-label="Precedente">
              <ChevronLeft className="h-8 w-8" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 z-10 text-cream/40 hover:text-cream md:right-8" aria-label="Successivo">
              <ChevronRight className="h-8 w-8" />
            </button>
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              className="relative max-h-[85vh] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <SlotImage slot={slots[active]} className="aspect-[16/10] max-h-[85vh]" fill={false} width={1400} height={900} />
              <p className="mt-4 text-center text-sm text-cream/50">{slots[active].alt}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}