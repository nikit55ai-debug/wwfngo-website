"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { nav, DONATE_URL } from "@/lib/content";
import Button from "./ui/Button";

function Logo({ dark }: { dark: boolean }) {
  return (
    <a
      href="#top"
      className="group flex items-center gap-2.5"
      aria-label="Wastepicker Welfare Foundation — home"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-paper">
        <Image
          src="/media/logo.jpeg"
          alt="Wastepicker Welfare Foundation logo"
          width={36}
          height={36}
          className="h-full w-full object-contain"
          priority
        />
      </span>
      <span
        className={`flex flex-col leading-none ${dark ? "text-ink" : "text-paper"}`}
      >
        <span className="font-display text-[0.95rem] font-bold tracking-tight">
          Waste Pickers
        </span>
        <span
          className={`text-[0.62rem] font-semibold uppercase tracking-[0.22em] ${
            dark ? "text-flow" : "text-paper/80"
          }`}
        >
          Welfare Foundation
        </span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? "border-b border-line bg-paper/85 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-ink/35 to-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo dark={solid} />

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  solid
                    ? "text-ink/75 hover:bg-ink/5 hover:text-ink"
                    : "text-paper/85 hover:bg-paper/15 hover:text-paper"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button href={DONATE_URL} size="md" className="hidden sm:inline-flex">
            Donate
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`flex h-11 w-11 items-center justify-center rounded-full lg:hidden ${
              solid ? "text-ink hover:bg-ink/5" : "text-paper hover:bg-paper/15"
            }`}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
              {open ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-line bg-paper px-5 pb-6 pt-2 lg:hidden"
      >
        <ul className="flex flex-col">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 text-base font-medium text-ink hover:bg-mist"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <Button
          href={DONATE_URL}
          size="lg"
          className="mt-3 w-full"
          onClick={() => setOpen(false)}
        >
          Donate
        </Button>
      </div>
    </header>
  );
}
