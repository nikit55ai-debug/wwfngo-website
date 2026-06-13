"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";
import { journey } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";

export default function TransformationJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(reduce ? journey.steps.length : 0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const fill = useTransform(scrollYProgress, [0.05, 0.9], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (reduce) return;
    setActive(Math.min(journey.steps.length, Math.floor(p * journey.steps.length) + 1));
  });

  return (
    <section id="journey" aria-labelledby="journey-heading" className="bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <SectionHeading
          id="journey-heading"
          eyebrow={journey.eyebrow}
          heading={journey.heading}
          intro={journey.intro}
        />

        <div ref={ref} className="relative mt-16">
          {/* Desktop horizontal progress rail */}
          <div
            aria-hidden
            className="absolute left-7 right-7 top-7 hidden h-0.5 bg-line md:block"
          />
          <motion.div
            aria-hidden
            style={{ scaleX: reduce ? 1 : fill }}
            className="absolute left-7 right-7 top-7 hidden h-0.5 origin-left bg-flow md:block"
          />
          {/* Mobile vertical progress rail */}
          <div
            aria-hidden
            className="absolute bottom-3 left-7 top-7 w-0.5 bg-line md:hidden"
          />
          <motion.div
            aria-hidden
            style={{ scaleY: reduce ? 1 : fill }}
            className="absolute bottom-3 left-7 top-7 w-0.5 origin-top bg-flow md:hidden"
          />

          <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
            {journey.steps.map((step, i) => {
              const lit = i < active;
              return (
                <li
                  key={step.no}
                  className="relative pl-20 md:pl-0"
                >
                  <div
                    className={`absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-full border-2 font-display text-lg font-semibold transition-colors duration-500 md:relative ${
                      lit
                        ? "border-flow bg-flow text-paper"
                        : "border-line bg-paper text-muted"
                    }`}
                  >
                    {step.no}
                  </div>
                  <h3 className="mt-0 font-display text-xl font-semibold text-ink md:mt-6">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">
                    {step.body}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
