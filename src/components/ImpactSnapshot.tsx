"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { stats } from "@/lib/content";
import WaveMark from "./ui/WaveMark";

function format(n: number, isYear?: boolean) {
  return isYear ? String(n) : n.toLocaleString("en-IN");
}

function CountUp({
  value,
  suffix,
  isYear,
}: {
  value: number;
  suffix: string;
  isYear?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (reduce || !inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, value, {
      duration: 1.5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        node.textContent = format(Math.round(latest), isYear) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, suffix, isYear]);

  // Real value rendered server-side (SEO + no-JS); animation overrides on view.
  return <span ref={ref}>{format(value, isYear) + suffix}</span>;
}

export default function ImpactSnapshot() {
  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="relative border-y border-line bg-paper"
    >
      <h2 id="impact-heading" className="sr-only">
        Our impact in numbers
      </h2>
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 py-16 sm:px-8 md:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-line bg-mist p-5 transition-colors hover:border-flow/30 sm:p-6"
          >
            <span
              aria-hidden
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-flow-pale text-flow"
            >
              <WaveMark size={20} />
            </span>
            <div className="mt-4 font-display text-4xl font-bold tabular-nums tracking-tight text-flow sm:text-5xl">
              {s.isYear ? (
                <span>{s.value}</span>
              ) : (
                <CountUp value={s.value} suffix={s.suffix} />
              )}
            </div>
            <div className="mt-3 text-base font-semibold text-ink">{s.label}</div>
            <div className="mt-1 text-sm leading-snug text-muted">{s.detail}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
