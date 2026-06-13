"use client";

import { motion, useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { rise, inView } from "@/lib/motion";

const noopSubscribe = () => () => {};
/** false during SSR / before hydration, true once running on the client. */
function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Delay in seconds before this element rises in. */
  delay?: number;
  as?: "div" | "li" | "section" | "article";
};

/**
 * Wraps content in the signature "rise into light" reveal.
 *
 * Robust by design: the server-rendered / pre-hydration markup is fully
 * VISIBLE, and the opacity-based reveal is only ever applied after the
 * component mounts on the client. This guarantees content is never left
 * stuck at opacity:0 — if JS is slow, blocked, or the in-view observer never
 * fires (a real failure mode on mobile, especially for tall sections), the
 * content still shows. The animation is pure progressive enhancement.
 *
 * Fully reduced-motion safe — when motion is disabled, content renders
 * statically with no transform.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();

  // Before hydration (and for reduced motion) render plain, visible markup —
  // never the hidden state. Nothing can get trapped invisible.
  if (reduce || !hydrated) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  // motion[as] is a union of element components; narrow to one concrete type
  // so props line up. The runtime tag is still `as`.
  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      className={className}
      variants={rise}
      initial="hidden"
      whileInView="visible"
      viewport={inView}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}
