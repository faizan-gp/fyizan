"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import type { Screenshot } from "@/lib/content/types";

// A cover-flow of the app's screens: drag, swipe, use the arrows or the
// arrow keys. The centred screen is upright; its neighbours fold away.
export function ScreenCarousel({ shots }: { shots: Pick<Screenshot, "src" | "alt">[] }) {
  const [index, setIndex] = useState(Math.min(1, shots.length - 1));
  const go = (next: number) => setIndex(Math.max(0, Math.min(shots.length - 1, next)));

  return (
    <div
      className="flow"
      role="region"
      aria-roledescription="carousel"
      aria-label="App screens"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
    >
      <motion.div
        className="flow-stage"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.25}
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) go(index + 1);
          else if (info.offset.x > 60) go(index - 1);
        }}
      >
        {shots.map((shot, i) => {
          const off = i - index;
          const abs = Math.abs(off);
          return (
            <motion.button
              key={shot.src}
              type="button"
              className="flow-item shot"
              aria-label={`Screen ${i + 1} of ${shots.length}: ${shot.alt}`}
              aria-current={off === 0 || undefined}
              onClick={() => go(i)}
              initial={false}
              animate={{
                x: `${off * 62}%`,
                rotateY: off === 0 ? 0 : off > 0 ? -38 : 38,
                scale: 1 - Math.min(abs, 3) * 0.12,
                opacity: abs > 2 ? 0 : 1 - abs * 0.18,
                zIndex: 10 - abs,
              }}
              transition={{ type: "spring", stiffness: 200, damping: 26 }}
              style={{ pointerEvents: abs > 2 ? "none" : undefined }}
            >
              <Image src={shot.src} alt={shot.alt} width={1179} height={2556} sizes="280px" draggable={false} />
            </motion.button>
          );
        })}
      </motion.div>
      <div className="flow-ctrl">
        <button type="button" className="btn ghost sm" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous screen">
          ←
        </button>
        <div className="flow-dots" aria-hidden="true">
          {shots.map((shot, i) => (
            <span key={shot.src} className={i === index ? "on" : undefined} />
          ))}
        </div>
        <button
          type="button"
          className="btn ghost sm"
          onClick={() => go(index + 1)}
          disabled={index === shots.length - 1}
          aria-label="Next screen"
        >
          →
        </button>
      </div>
    </div>
  );
}
