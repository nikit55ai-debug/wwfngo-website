"use client";

import { useState } from "react";
import Image from "next/image";
import { footer, org } from "@/lib/content";
import { openVolunteerForm } from "@/lib/volunteer";

function FooterLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-paper">
        <Image
          src="/media/logo.jpeg"
          alt="Wastepicker Welfare Foundation logo"
          width={36}
          height={36}
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-none text-paper">
        <span className="font-display text-[0.95rem] font-bold tracking-tight">
          Waste Pickers
        </span>
        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-flow-soft">
          Welfare Foundation
        </span>
      </span>
    </div>
  );
}

export default function Footer() {
  const [sent, setSent] = useState(false);

  return (
    <footer
      id="footer"
      className="border-t border-paper/10 bg-ink text-paper/80"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          {/* Brand + contact */}
          <div>
            <FooterLogo />
            <p className="mt-5 max-w-xs text-pretty text-sm leading-relaxed text-paper/65">
              {footer.blurb}
            </p>
            <address className="mt-6 space-y-2 text-sm not-italic text-paper/70">
              <p>{org.address}</p>
              <p className="flex flex-wrap gap-x-3">
                {org.phones.map((ph) => (
                  <a
                    key={ph}
                    href={`tel:${ph.replace(/\s/g, "")}`}
                    className="hover:text-flow-soft"
                  >
                    {ph}
                  </a>
                ))}
              </p>
              <a href={`mailto:${org.email}`} className="inline-block hover:text-flow-soft">
                {org.email}
              </a>
            </address>
          </div>

          {/* Link columns */}
          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-paper">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      onClick={
                        l.href === "#volunteer"
                          ? (e) => {
                              e.preventDefault();
                              openVolunteerForm();
                            }
                          : undefined
                      }
                      className="text-sm text-paper/70 transition-colors hover:text-flow-soft"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-paper">
              {footer.newsletter.heading}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-paper/65">
              {footer.newsletter.body}
            </p>
            {sent ? (
              <p
                role="status"
                className="mt-4 rounded-xl bg-flow-soft/15 px-4 py-3 text-sm font-medium text-flow-soft"
              >
                Thank you — you&apos;re on the list.
              </p>
            ) : (
              <form
                className="mt-4 flex flex-col gap-2 sm:flex-row"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true); // TODO: wire to a real email/newsletter backend
                }}
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={footer.newsletter.placeholder}
                  className="min-h-11 w-full rounded-full border border-paper/20 bg-paper/5 px-4 text-sm text-paper outline-none placeholder:text-paper/40 focus-visible:border-flow-soft"
                />
                <button
                  type="submit"
                  className="min-h-11 shrink-0 rounded-full bg-flow px-5 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  {footer.newsletter.cta}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-paper/10 pt-7 sm:flex-row sm:items-center">
          <p className="text-xs text-paper/55">{footer.legal}</p>
          <ul className="flex flex-wrap gap-2">
            {footer.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 items-center rounded-full border border-paper/15 px-3 text-xs font-medium text-paper/70 transition-colors hover:border-flow-soft hover:text-flow-soft"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
