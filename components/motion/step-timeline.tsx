"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import type { LoopStep, Screenshot } from "@/lib/content/types";

const STEP_MS = 4800;

// "How it works" as a playable sequence: steps advance on their own with a
// progress bar, pause while hovered, and jump when clicked. The art on the
// right changes with the step.
export function StepTimeline({ steps, shots }: { steps: LoopStep[]; shots: Pick<Screenshot, "src" | "alt">[] }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-120px" });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const running = inView && !paused && !reduce;
  const shot = shots.length ? shots[active % shots.length] : undefined;

  return (
    <div
      ref={ref}
      className="timeline"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <ol className="timeline-list">
        {steps.map((step, i) => {
          const on = i === active;
          return (
            <li key={step.title} className={on ? "on" : undefined}>
              <button type="button" aria-expanded={on} onClick={() => setActive(i)}>
                <span className="t-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-title">{step.title}</span>
              </button>
              <motion.div
                className="t-body"
                initial={false}
                animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }}
                transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                aria-hidden={!on}
              >
                <p>{step.description}</p>
              </motion.div>
              <span className="t-track" aria-hidden="true">
                {on && (
                  <motion.span
                    key={`${active}-${running}`}
                    className="t-fill"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: running ? 1 : 0.02 }}
                    transition={{ duration: running ? STEP_MS / 1000 : 0.2, ease: "linear" }}
                    onAnimationComplete={() => {
                      if (running) setActive((a) => (a + 1) % steps.length);
                    }}
                  />
                )}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="timeline-art" aria-hidden="true">
        <div className="blob" />
        <AnimatePresence mode="popLayout">
          {shot ? (
            <motion.div
              key={`${active}-${shot.src}`}
              className="shot t-shot"
              initial={{ opacity: 0, rotateY: 35, x: 60, scale: 0.9 }}
              animate={{ opacity: 1, rotateY: 0, x: 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: -35, x: -60, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 140, damping: 20 }}
            >
              <Image src={shot.src} alt="" width={1179} height={2556} sizes="300px" />
            </motion.div>
          ) : (
            <motion.div
              key={active}
              className="t-big"
              initial={{ opacity: 0, scale: 0.6, rotate: -12 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.4 }}
              transition={{ type: "spring", stiffness: 160, damping: 16 }}
            >
              {String(active + 1).padStart(2, "0")}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
