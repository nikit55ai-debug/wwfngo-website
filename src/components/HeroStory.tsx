"use client";

import { motion, useReducedMotion } from "motion/react";
import { hero, DONATE_URL } from "@/lib/content";
import Button from "./ui/Button";

export default function HeroStory() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative"
    >
      <div className="flex min-h-dvh flex-col justify-end overflow-hidden">
        {/* Background video — autoplaying ambient loop */}
        <video
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          src="/media/hero_section.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden
        />

        {/* Legibility scrim (static) — blue-tinted */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/95 via-navy/70 to-navy-deep/65"
        />
        {/* Extra readability anchor behind the copy (bottom-left) */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_15%_100%,rgba(2,8,24,0.7),transparent_60%)]"
        />
        {/* Brand blue wash */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-br from-flow/30 via-transparent to-transparent"
        />
        {/* Dot-grid motif */}
        <div
          aria-hidden
          className="dot-grid absolute inset-0 -z-10 text-flow-soft opacity-[0.12]"
        />
        {/* Flow glow (the rising pulse) */}
        <div
          aria-hidden
          className="glow-flow absolute inset-x-0 bottom-0 -z-10 h-2/3 opacity-70"
        />

        {/* Content */}
        <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pb-28">
          <motion.div
            className="max-w-3xl"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-paper/30 bg-navy-deep/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-paper backdrop-blur-sm">
              {hero.eyebrow}
            </p>
            <h1 className="font-display text-balance text-4xl font-bold leading-[1.04] text-paper [text-shadow:0_2px_24px_rgba(2,8,24,0.6)] sm:text-6xl lg:text-7xl">
              {hero.headlineLead}{" "}
              <span className="text-flow-soft">{hero.headlineEmph}</span>
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-paper/95 [text-shadow:0_1px_12px_rgba(2,8,24,0.55)] sm:text-lg">
              {hero.body}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href={DONATE_URL} size="lg">
                {hero.primaryCta}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Button>
              <a
                href="#impact"
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-paper/30 px-7 text-base font-semibold text-paper transition-colors hover:bg-paper/10"
              >
                {hero.secondaryCta}
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 text-paper/70"
        >
          <span className="text-[0.7rem] font-medium uppercase tracking-[0.2em]">
            Scroll
          </span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 5v14M6 13l6 6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
