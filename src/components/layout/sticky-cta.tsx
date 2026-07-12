"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useReservation } from "@/providers/reservation-provider";

export function StickyCta() {
  const [visible, setVisible] = useState(false);
  const { open } = useReservation();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.5);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Mobile — full-width sticky bar */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 z-40 border-t border-charcoal/10 glass-light px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden"
          >
            <Button variant="copper" className="w-full" onClick={open}>
              Prenota un tavolo
            </Button>
          </motion.div>

          {/* Desktop */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 z-40 hidden border-t border-charcoal/10 glass-light px-6 py-3 md:flex md:items-center md:justify-between"
          >
            <p className="text-sm text-muted-fg">
              <span className="font-medium text-charcoal">Serata perfetta?</span>{" "}
              Prenota il tuo tavolo a Tertenia
            </p>
            <Button variant="copper" size="sm" onClick={open}>
              Prenota ora
            </Button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}