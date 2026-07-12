"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Flame, Leaf, Sparkles } from "lucide-react";
import { menuItems, menuCategories, type MenuCategory } from "@/data/menu";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function MenuExperience() {
  const [category, setCategory] = useState<MenuCategory | "all">("all");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return menuItems.filter((item) => {
      const cat = category === "all" || item.category === category;
      const q = search === "" ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());
      return cat && q;
    });
  }, [category, search]);

  return (
    <div>
      <div className="sticky top-14 z-30 glass-light py-3 sm:top-16 sm:py-4 md:top-20">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-3 px-4 sm:gap-4 sm:px-6 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="relative max-w-xs flex-1">
            <Search className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-fg" />
            <Input
              placeholder="Cerca..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setCategory("all")}
              className={cn("label-caps px-4 py-2 transition-colors", category === "all" ? "bg-charcoal text-cream" : "text-muted-fg hover:text-charcoal")}
            >
              Tutto
            </button>
            {menuCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={cn("label-caps px-4 py-2 transition-colors", category === c.id ? "bg-charcoal text-cream" : "text-muted-fg hover:text-charcoal")}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-10">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: i * 0.03 }}
              className="group border-b border-charcoal/8"
            >
              <button
                onClick={() => setExpanded(expanded === item.id ? null : item.id)}
                className="flex w-full items-baseline justify-between gap-6 py-8 text-left transition-colors hover:text-copper"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-2xl font-light md:text-3xl">{item.name}</h3>
                    {item.tags?.includes("piccante") && <Flame className="h-4 w-4 text-terracotta" />}
                    {item.tags?.includes("vegetariana") && <Leaf className="h-4 w-4 text-olive" />}
                    {item.featured && <Sparkles className="h-4 w-4 text-gold" />}
                  </div>
                  <p className="mt-2 max-w-xl text-sm text-muted-fg line-clamp-1 md:line-clamp-none">
                    {item.description}
                  </p>
                </div>
                <motion.span
                  className="font-display shrink-0 text-2xl text-copper md:text-3xl"
                  whileHover={{ scale: 1.08 }}
                >
                  €{item.price}
                </motion.span>
              </button>

              <AnimatePresence>
                {expanded === item.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8 pl-0 md:pl-4">
                      <p className="max-w-lg text-sm leading-relaxed text-muted-fg">{item.description}</p>
                      {item.tags && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.tags.map((t) => (
                            <span key={t} className="label-caps border border-charcoal/10 px-3 py-1 text-muted-fg">{t}</span>
                          ))}
                        </div>
                      )}
                      <p className="mt-4 text-xs text-muted-fg/60">
                        Per informazioni su allergeni, chiedere al personale.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>

        {filtered.length === 0 && (
          <p className="py-20 text-center text-muted-fg">Nessun risultato trovato.</p>
        )}
      </div>
    </div>
  );
}