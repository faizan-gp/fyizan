"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useState, type CSSProperties } from "react";

export interface OrbitApp {
  slug: string;
  name: string;
  href: string;
  icon?: string;
  accent: string;
  category: string;
  spotlight: { title: string; text: string };
}

const RINGS = [
  { inset: "23%", speed: 8 },
  { inset: "2%", speed: -6 },
];

// The repository as a small solar system: the Fyizan mark at the centre,
// each app on an orbit. Hovering or focusing an app pauses the orbit and
// puts it in the spotlight card; otherwise the spotlight cycles on its own.
export function HeroOrbit({ apps }: { apps: OrbitApp[] }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  const angles = [useMotionValue(0), useMotionValue(0)];
  useAnimationFrame((_, delta) => {
    if (held || reduce) return;
    RINGS.forEach((ring, r) => angles[r].set(angles[r].get() + (ring.speed * delta) / 1000));
  });

  useEffect(() => {
    if (held || apps.length < 2) return;
    const id = setInterval(() => setActive((i) => (i + 1) % apps.length), 3200);
    return () => clearInterval(id);
  }, [held, apps.length]);

  // Pointer parallax on the whole system.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tiltX = useSpring(useTransform(my, [-1, 1], [10, -10]), { stiffness: 90, damping: 16 });
  const tiltY = useSpring(useTransform(mx, [-1, 1], [-12, 12]), { stiffness: 90, damping: 16 });

  const current = apps[active];
  const rings = RINGS.map((_, r) => apps.map((app, i) => ({ app, i })).filter(({ i }) => i % RINGS.length === r));

  return (
    <div
      className="orbit-stage"
      onPointerMove={(e) => {
        if (reduce) return;
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
        my.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div className="orbit" style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1100 }}>
        <div className="orbit-glow" aria-hidden="true" />
        {RINGS.map((ring, r) => (
          <Ring key={r} inset={ring.inset} angle={angles[r]}>
            {rings[r].map(({ app, i }, k) => {
              const theta = (k / Math.max(rings[r].length, 1)) * Math.PI * 2 + r * 0.9;
              return (
                <Planet
                  key={app.slug}
                  app={app}
                  angle={angles[r]}
                  style={{ left: `${50 + 50 * Math.cos(theta)}%`, top: `${50 + 50 * Math.sin(theta)}%` }}
                  active={i === active}
                  onEnter={() => {
                    setHeld(true);
                    setActive(i);
                  }}
                  onLeave={() => setHeld(false)}
                />
              );
            })}
          </Ring>
        ))}
        <motion.div
          className="orbit-core"
          animate={reduce ? undefined : { scale: [1, 1.05, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image src="/logo.png" alt="Fyizan" width={160} height={160} priority />
        </motion.div>
      </motion.div>

      <div className="orbit-card card" aria-live="polite">
        <AnimatePresence mode="wait">
          {current && (
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28 }}
              className="orbit-card-in"
              style={{ "--app": current.accent } as CSSProperties}
            >
              {current.icon && <Image src={current.icon} alt="" width={44} height={44} />}
              <div>
                <span className="tag">{current.category}</span>
                <b>{current.spotlight.title}</b>
                <span className="muted">
                  {current.name} · {current.spotlight.text}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="orbit-dots" role="group" aria-label="Spotlight an app">
          {apps.map((app, i) => (
            <button
              key={app.slug}
              type="button"
              aria-label={app.name}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              {i === active && <motion.span layoutId="orbit-dot" className="on" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Ring({ inset, angle, children }: { inset: string; angle: MotionValue<number>; children: React.ReactNode }) {
  return (
    <motion.div className="ring" style={{ inset, rotate: angle }}>
      {children}
    </motion.div>
  );
}

function Planet({
  app,
  angle,
  style,
  active,
  onEnter,
  onLeave,
}: {
  app: OrbitApp;
  angle: MotionValue<number>;
  style: CSSProperties;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const counter = useTransform(angle, (a) => -a);
  return (
    <motion.div className="planet" style={{ ...style, rotate: counter, "--app": app.accent } as never}>
      <Link
        href={app.href}
        aria-label={`${app.name}: ${app.spotlight.title}`}
        className={active ? "on" : undefined}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        onFocus={onEnter}
        onBlur={onLeave}
      >
        <motion.span
          className="planet-in"
          animate={{ scale: active ? 1.18 : 1 }}
          whileHover={{ scale: 1.25 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
        >
          {app.icon ? <Image src={app.icon} alt="" width={72} height={72} /> : app.name.slice(0, 1)}
        </motion.span>
        <span className="planet-name">{app.name}</span>
      </Link>
    </motion.div>
  );
}
