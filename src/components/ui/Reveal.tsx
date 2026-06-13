"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { rise, inView } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Delay in seconds before this element rises in. */
  delay?: number;
  as?: "div" | "li" | "section" | "article";
};

/**
 * Wraps content in the signature "rise into light" reveal.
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
  const MotionTag = motion[as];

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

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
