"use client";

import { useState } from "react";
import { donate, DONATE_URL } from "@/lib/content";
import { openVolunteerForm } from "@/lib/volunteer";
import Button from "./ui/Button";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function DonateCTA() {
  const featuredIndex = donate.amounts.findIndex((a) => a.featured);
  const [selected, setSelected] = useState(featuredIndex < 0 ? 0 : featuredIndex);
  const [custom, setCustom] = useState("");
  const [monthly, setMonthly] = useState(false);

  const isCustom = selected === -1;
  const customValue = Number(custom) || 0;
  const amount = isCustom ? customValue : donate.amounts[selected].value;
  const impact = isCustom
    ? "Every rupee goes toward a child's education and dignity."
    : donate.amounts[selected].impact;

  const href =
    amount > 0
      ? `${DONATE_URL}?amount=${amount}&interval=${monthly ? "monthly" : "once"}`
      : DONATE_URL;

  return (
    <section
      id="donate"
      aria-labelledby="donate-heading"
      className="relative overflow-hidden"
    >
      <div aria-hidden className="bg-flow-gradient absolute inset-0" />
      <div
        aria-hidden
        className="dot-grid absolute inset-0 text-flow-soft opacity-[0.12]"
      />
      <div
        aria-hidden
        className="flow-radar absolute -right-32 -top-32 h-[34rem] w-[34rem] opacity-50"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-2 lg:gap-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-paper/15 bg-paper/10 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-flow-soft">
            <span aria-hidden className="block h-1.5 w-1.5 rounded-full bg-current" />
            {donate.eyebrow}
          </span>
          <h2
            id="donate-heading"
            className="mt-4 max-w-xl font-display text-balance text-3xl font-bold leading-[1.08] text-paper sm:text-4xl md:text-[2.75rem]"
          >
            {donate.heading}
          </h2>
          <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-paper/80 sm:text-lg">
            {donate.body}
          </p>
          <p className="mt-6 flex items-center gap-2 text-sm font-medium text-paper/75">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M12 3l7 3v5c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6l7-3Z" />
              <path d="M9.5 12l1.8 1.8L15 10" />
            </svg>
            {donate.reassurance}
          </p>
        </div>

        {/* Donation card */}
        <div className="rounded-3xl border border-ink/10 bg-paper p-6 shadow-[0_30px_60px_-30px_rgba(26,21,18,0.4)] sm:p-8">
          {/* frequency toggle */}
          <div
            role="radiogroup"
            aria-label="Giving frequency"
            className="mb-6 grid grid-cols-2 gap-1 rounded-full bg-mist p-1"
          >
            {[
              { label: "One-time", val: false },
              { label: "Monthly", val: true },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                role="radio"
                aria-checked={monthly === opt.val}
                onClick={() => setMonthly(opt.val)}
                className={`min-h-10 rounded-full text-sm font-semibold transition-colors ${
                  monthly === opt.val
                    ? "bg-flow text-paper"
                    : "text-ink/60 hover:text-ink"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-ink">
              Choose an amount
            </legend>
            <div className="grid grid-cols-3 gap-3">
              {donate.amounts.map((a, i) => (
                <button
                  key={a.value}
                  type="button"
                  aria-pressed={selected === i}
                  onClick={() => {
                    setSelected(i);
                    setCustom("");
                  }}
                  className={`min-h-12 rounded-xl border-2 text-base font-bold tabular-nums transition-colors ${
                    selected === i
                      ? "border-flow bg-flow text-paper"
                      : "border-line text-ink hover:border-flow/40"
                  }`}
                >
                  {inr(a.value)}
                </button>
              ))}
            </div>

            <div className="mt-3">
              <label htmlFor="custom-amount" className="sr-only">
                {donate.customLabel}
              </label>
              <div
                className={`flex items-center rounded-xl border-2 px-4 transition-colors ${
                  isCustom ? "border-flow" : "border-line"
                }`}
              >
                <span className="text-base font-bold text-ink/50">₹</span>
                <input
                  id="custom-amount"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  placeholder={donate.customLabel}
                  value={custom}
                  onChange={(e) => setCustom(e.target.value)}
                  onFocus={() => setSelected(-1)}
                  className="min-h-12 w-full bg-transparent px-2 text-base font-semibold text-ink outline-none placeholder:font-medium placeholder:text-muted"
                />
              </div>
            </div>
          </fieldset>

          <p className="mt-4 rounded-xl bg-flow-pale px-4 py-3 text-sm font-medium text-ink/80">
            {impact}
          </p>

          <Button href={href} size="lg" className="mt-5 w-full">
            {donate.primaryCta}
            {amount > 0 ? ` · ${inr(amount)}${monthly ? "/mo" : ""}` : ""}
          </Button>
          <button
            type="button"
            onClick={openVolunteerForm}
            className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-ink/15 bg-paper px-5 text-sm font-semibold text-ink transition-[transform,color,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-flow/40 hover:text-flow active:scale-[0.98]"
          >
            {donate.volunteerCta}
          </button>
        </div>
      </div>
    </section>
  );
}
