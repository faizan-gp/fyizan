"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState, type ReactNode } from "react";

export interface CatalogItem {
  categorySlug: string;
  card: ReactNode;
  key: string;
}

// Filters pre-rendered app cards by category. The cards are server-rendered
// and passed in, so no app content is shipped to the client twice. Cards
// slide into their new places and fade out when filtered away.
export function AppCatalog({
  categories,
  items,
}: {
  categories: { slug: string; name: string; count: number }[];
  items: CatalogItem[];
}) {
  const [active, setActive] = useState("all");
  const visible = items.filter((item) => active === "all" || item.categorySlug === active);
  const options = [{ slug: "all", name: "Everything", count: items.length }, ...categories];

  return (
    <LayoutGroup>
      <div className="seg" role="group" aria-label="Filter by category">
        {options.map((option) => {
          const on = active === option.slug;
          return (
            <button key={option.slug} type="button" aria-pressed={on} onClick={() => setActive(option.slug)}>
              {on && <motion.span layoutId="seg-pill" className="seg-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="seg-label">
                {option.name}
                <span className="seg-count">{option.count}</span>
              </span>
            </button>
          );
        })}
      </div>
      <motion.div layout className="app-grid catalog-grid">
        <AnimatePresence mode="popLayout">
          {visible.map((item) => (
            <motion.div
              key={item.key}
              layout
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ type: "spring", stiffness: 220, damping: 26 }}
              className="catalog-cell"
            >
              {item.card}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </LayoutGroup>
  );
}
