"use client";

import { useEffect, useRef, useState } from "react";
import { volunteer } from "@/lib/content";
import {
  VOLUNTEER_EVENT,
  buildVolunteerMailto,
  type VolunteerDetails,
} from "@/lib/volunteer";

const fieldCls =
  "min-h-12 w-full rounded-xl border-2 border-line bg-paper px-4 text-base text-ink outline-none transition-colors placeholder:font-medium placeholder:text-muted focus-visible:border-flow";
const labelCls = "mb-1.5 block text-sm font-semibold text-ink";

export default function VolunteerModal() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  // Open on the shared window event dispatched by any trigger.
  useEffect(() => {
    const onOpen = () => {
      setSent(false);
      setOpen(true);
    };
    window.addEventListener(VOLUNTEER_EVENT, onOpen);
    return () => window.removeEventListener(VOLUNTEER_EVENT, onOpen);
  }, []);

  // Escape to close + lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstFieldRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const details: VolunteerDetails = {
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim(),
      city: String(fd.get("city") ?? "").trim(),
      interest: String(fd.get("interest") ?? "").trim(),
      message: String(fd.get("message") ?? "").trim(),
    };
    // Hand off to the visitor's mail app, pre-addressed to our team.
    window.location.href = buildVolunteerMailto(details);
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center overflow-y-auto p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="volunteer-heading"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close volunteer form"
        onClick={() => setOpen(false)}
        className="fixed inset-0 bg-ink/55 backdrop-blur-sm"
      />

      {/* Panel */}
      <div
        ref={dialogRef}
        className="relative w-full max-w-lg rounded-t-3xl bg-paper p-6 shadow-[0_30px_80px_-20px_rgba(26,21,18,0.5)] sm:rounded-3xl sm:p-8"
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-ink/50 transition-colors hover:bg-mist hover:text-ink"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {sent ? (
          <div className="py-6 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-flow-pale text-flow">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M5 13l4 4L19 7"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h2
              id="volunteer-heading"
              className="mt-5 font-display text-2xl font-bold text-ink"
            >
              {volunteer.successTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-sm text-pretty text-sm leading-relaxed text-ink/70">
              {volunteer.successBody}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-6 min-h-11 rounded-full bg-flow px-6 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <span className="inline-flex items-center gap-2 rounded-full bg-flow-pale px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-flow">
              {volunteer.eyebrow}
            </span>
            <h2
              id="volunteer-heading"
              className="mt-3 font-display text-2xl font-bold leading-tight text-ink sm:text-3xl"
            >
              {volunteer.heading}
            </h2>
            <p className="mt-2 text-pretty text-sm leading-relaxed text-ink/70">
              {volunteer.body}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="v-name" className={labelCls}>
                    Full name <span className="text-flow">*</span>
                  </label>
                  <input
                    ref={firstFieldRef}
                    id="v-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className={fieldCls}
                  />
                </div>
                <div>
                  <label htmlFor="v-email" className={labelCls}>
                    Email <span className="text-flow">*</span>
                  </label>
                  <input
                    id="v-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@email.com"
                    className={fieldCls}
                  />
                </div>
                <div>
                  <label htmlFor="v-phone" className={labelCls}>
                    Phone
                  </label>
                  <input
                    id="v-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+91 …"
                    className={fieldCls}
                  />
                </div>
                <div>
                  <label htmlFor="v-city" className={labelCls}>
                    City
                  </label>
                  <input
                    id="v-city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="e.g. Delhi"
                    className={fieldCls}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="v-interest" className={labelCls}>
                  How would you like to help?
                </label>
                <select
                  id="v-interest"
                  name="interest"
                  defaultValue={volunteer.interests[0]}
                  className={`${fieldCls} appearance-none bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10`}
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23736b63' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
                  }}
                >
                  {volunteer.interests.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="v-message" className={labelCls}>
                  Anything you&apos;d like to add?
                </label>
                <textarea
                  id="v-message"
                  name="message"
                  rows={3}
                  placeholder="Availability, skills, questions…"
                  className={`${fieldCls} min-h-24 resize-y py-3`}
                />
              </div>

              <button
                type="submit"
                className="min-h-13 w-full rounded-full bg-flow px-7 text-base font-semibold text-paper shadow-[0_10px_28px_-10px_rgba(27,77,228,0.75)] transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
              >
                {volunteer.submitCta}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
