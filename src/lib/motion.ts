import type { Variants, Transition } from "motion/react";

/** Shared easing — a calm, premium ease-out. */
export const easeOut: Transition["ease"] = [0.22, 1, 0.36, 1];

/** "Rising into light" — the signature reveal: content lifts up and fades in. */
export const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
};

/** Stagger container for grids/lists. */
export const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

/**
 * Default viewport config for in-view reveals.
 * `amount: "some"` fires as soon as any part of the element enters, and the
 * negative bottom margin starts it a little before it reaches the viewport.
 * This is far more reliable on small/mobile screens than a high ratio like
 * 0.3, which tall sections may never satisfy — leaving content stuck hidden.
 */
export const inView = {
  once: true,
  amount: "some",
  margin: "0px 0px -10% 0px",
} as const;
