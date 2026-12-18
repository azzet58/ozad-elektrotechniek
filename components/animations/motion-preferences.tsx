"use client";

import { MotionConfig } from "motion/react";

/**
 * Animations follow the visitor's "reduce motion" setting: elements fade
 * in without moving. Scroll-linked effects (parallax, carousel) and the
 * counters are not covered; see docs/handover.md, section 9.
 */
export function MotionPreferences({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
