"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { business } from "@/data/business";

export function FloatingWhatsapp() {
  const url = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent("Buonasera! Vorrei prenotare un tavolo.")}`;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed z-40 flex h-14 w-14 touch-target items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))] md:bottom-8 md:right-8"
      aria-label="Contattaci su WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </motion.a>
  );
}