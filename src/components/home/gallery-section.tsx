"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TextReveal } from "@/components/motion/text-reveal";
import { SlotImage } from "@/components/ui/slot-image";
import { getSlot } from "@/data/images";

const galleryLayout = [
  { id: "pizza" as const, span: "col-span-6 row-span-2 md:col-span-5", aspect: "min-h-[400px]" },
  { id: "pizza-signature" as const, span: "col-span-6 md:col-span-4", aspect: "aspect-[4/3]" },
  { id: "kitchen" as const, span: "col-span-6 md:col-span-3", aspect: "aspect-square" },
  { id: "ingredients" as const, span: "col-span-6 md:col-span-4", aspect: "aspect-[3/4]" },
  { id: "desserts" as const, span: "col-span-6 md:col-span-5", aspect: "aspect-[16/10]" },
];

export function GallerySection() {
  return (
    <section className="bg-stone/30 py-20 md:py-32 lg:py-48">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex items-end justify-between">
          <TextReveal>
            <p className="label-caps text-copper">Galleria</p>
            <h2 className="display-md mt-3">Frame by frame</h2>
          </TextReveal>
          <Link
            href="/galleria"
            className="group hidden items-center gap-2 text-sm md:flex"
          >
            <span className="label-caps">Tutta la galleria</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-6 gap-3 md:gap-4">
          {galleryLayout.map((item, i) => (
            <motion.div
              key={item.id}
              className={`${item.span} overflow-hidden`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <SlotImage
                slot={getSlot(item.id)}
                className={item.aspect}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}