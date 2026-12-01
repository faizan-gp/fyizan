"use client";

import { motion } from "framer-motion";

// Privacy points arrive one by one, each tick drawing itself in.
export function CheckList({ items }: { items: string[] }) {
  return (
    <motion.ul
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.22 } } }}
    >
      {items.map((item) => (
        <motion.li key={item} variants={{ hidden: { opacity: 0, x: -18 }, show: { opacity: 1, x: 0 } }}>
          <span className="tick">
            <svg viewBox="0 0 24 24" className="ico" aria-hidden="true">
              <motion.path
                d="M5 12.5l4.5 4.5L19 7.5"
                variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.5, delay: 0.15 } } }}
              />
            </svg>
          </span>
          <span>{item}</span>
        </motion.li>
      ))}
    </motion.ul>
  );
}
