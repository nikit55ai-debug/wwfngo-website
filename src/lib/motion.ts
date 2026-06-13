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

/** Default viewport config for whileInView reveals. */
export const inView = { once: true, amount: 0.3 } as const;
