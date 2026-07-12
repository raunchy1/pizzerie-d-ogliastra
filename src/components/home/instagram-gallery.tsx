"use client";

import { motion } from "framer-motion";
import { InstagramIcon } from "@/components/icons/instagram";
import { TextReveal } from "@/components/motion/text-reveal";
import { SlotImage } from "@/components/ui/slot-image";
import { instagramSlots } from "@/data/images";
import { business } from "@/data/business";

export function InstagramGallery() {
  return (
    <section className="bg-charcoal py-20 text-cream md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <TextReveal>
            <p className="label-caps text-gold/60">Social</p>
            <h2 className="display-md mt-3">@pizzeria_da_andre_e_miry</h2>
          </TextReveal>
          {business.social.instagram && (
            <a
              href={business.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-sm transition-colors hover:text-gold"
            >
              <InstagramIcon className="h-5 w-5" />
              <span className="label-caps">Seguici su Instagram</span>
            </a>
          )}
        </div>

        <div className="mt-12 grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 lg:grid-cols-6">
          {instagramSlots.map((slot, i) => (
            <motion.a
              key={slot.id}
              href={business.social.instagram ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className={`overflow-hidden ${i === 0 ? "col-span-2 row-span-2 md:col-span-2" : ""}`}
              whileHover={{ scale: 0.98 }}
              transition={{ duration: 0.4 }}
            >
              <SlotImage
                slot={slot}
                className={i === 0 ? "aspect-square md:min-h-[400px]" : "aspect-square"}
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}