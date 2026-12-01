"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useId, useState, type CSSProperties } from "react";
import type { IconName } from "@/lib/content/types";
import { Icon } from "../icons";

export interface ExplorerApp {
  slug: string;
  name: string;
  href: string;
  icon?: string;
  accent: string;
  rows: { icon: IconName; label: string; value: string }[];
  highlights: string[];
}

// The side-by-side comparison, one app at a time: pick an app on the rail
// and its facts deal out as cards.
export function AppExplorer({ apps }: { apps: ExplorerApp[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const app = apps[active];

  return (
    <div className="explorer card" style={{ "--app": app.accent } as CSSProperties}>
      <div className="explorer-rail" role="tablist" aria-label="Choose an app" aria-orientation="vertical">
        {apps.map((item, i) => {
          const on = i === active;
          return (
            <button
              key={item.slug}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={on}
              aria-controls={`${id}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown" || e.key === "ArrowRight") setActive((i + 1) % apps.length);
                if (e.key === "ArrowUp" || e.key === "ArrowLeft") setActive((i - 1 + apps.length) % apps.length);
              }}
              style={{ "--app": item.accent } as CSSProperties}
            >
              {on && <motion.span layoutId={`${id}-rail`} className="rail-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              {item.icon && <Image src={item.icon} alt="" width={40} height={40} />}
              <span>{item.name}</span>
            </button>
          );
        })}
      </div>

      <div className="explorer-panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={app.slug}
            initial="hidden"
            animate="show"
            exit="exit"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } }, exit: { opacity: 0, transition: { duration: 0.15 } } }}
          >
            <motion.div className="explorer-head" variants={CARD}>
              <h3>{app.name}</h3>
              <Link className="link-more" href={app.href}>
                Open page <Icon name="arrow" />
              </Link>
            </motion.div>
            <div className="spec-grid">
              {app.rows.map((row) => (
                <motion.div key={row.label} className="spec" variants={CARD}>
                  <span className="spec-ic">
                    <Icon name={row.icon} />
                  </span>
                  <span className="spec-label">{row.label}</span>
                  <span className="spec-value">{row.value}</span>
                </motion.div>
              ))}
            </div>
            <motion.div className="explorer-tags" variants={CARD}>
              {app.highlights.map((h) => (
                <span key={h} className="pill">
                  {h}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

const CARD = {
  hidden: { opacity: 0, y: 16, rotateX: -20 },
  show: { opacity: 1, y: 0, rotateX: 0, transition: { type: "spring" as const, stiffness: 240, damping: 22 } },
};
