"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const KEY = "ogliastra-cookie-consent";

export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(KEY)) {
      const t = setTimeout(() => setShow(true), 2000);
      return () => clearTimeout(t);
    }
  }, []);

  const accept = (v: string) => {
    localStorage.setItem(KEY, v);
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          className="fixed bottom-4 left-4 right-4 z-50 md:left-auto md:right-8 md:max-w-md"
        >
          <div className="glass-light p-6 shadow-2xl">
            <p className="text-sm font-medium">Cookie</p>
            <p className="mt-2 text-xs leading-relaxed text-muted-fg">
              Utilizziamo cookie per migliorare l&apos;esperienza.{" "}
              <Link href="/privacy" className="text-copper underline">Privacy</Link>
            </p>
            <div className="mt-4 flex gap-2">
              <Button variant="outline" size="sm" onClick={() => accept("declined")}>Rifiuta</Button>
              <Button variant="default" size="sm" onClick={() => accept("accepted")}>Accetta</Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}