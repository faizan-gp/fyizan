"use client";

import { motion } from "framer-motion";
import { useId, useState } from "react";
import type { FaqItem } from "@/lib/content/types";

// Answers stay in the HTML (for search and for readers without JS); closed
// ones are collapsed to zero height rather than removed.
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="faq">
      {items.map((item, i) => {
        const on = open === i;
        return (
          <motion.div key={item.question} className={`card faq-item ${on ? "on" : ""}`} layout transition={{ duration: 0.25 }}>
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(on ? null : i)}
              >
                {item.question}
                <motion.span className="faq-x" animate={{ rotate: on ? 45 : 0 }} aria-hidden="true">
                  +
                </motion.span>
              </button>
            </h3>
            <motion.div
              id={`${id}-${i}`}
              initial={false}
              animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }}
              transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
              style={{ overflow: "hidden" }}
              aria-hidden={!on}
            >
              <p>{item.answer}</p>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
