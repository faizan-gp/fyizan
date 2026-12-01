"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

// Every motion component on the site honours the visitor's reduced-motion
// setting: transform and layout animations are skipped, fades still run.
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
