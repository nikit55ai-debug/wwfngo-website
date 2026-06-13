import { partners } from "@/lib/content";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function Partners() {
  return (
    <section id="partners" aria-labelledby="partners-heading" className="bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-28">
        <SectionHeading
          id="partners-heading"
          eyebrow={partners.eyebrow}
          heading={partners.heading}
        />

        {/* Partner wordmarks (swap for official logos when available) */}
        <Reveal className="mt-12 flex flex-wrap items-center gap-4">
          {partners.logos.map((name) => (
            <span
              key={name}
              data-swap="partner-logo"
              className="rounded-xl border border-line bg-mist px-6 py-4 text-sm font-semibold tracking-tight text-ink/65"
            >
              {name}
            </span>
          ))}
        </Reveal>

        {/* Registration & compliance — concrete trust signals */}
        <Reveal className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4" delay={0.05}>
          {partners.badges.map((b) => (
            <div
              key={b.label}
              className="flex items-start gap-3 rounded-2xl border border-line bg-mist p-5"
            >
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-flow-pale text-flow">
                <svg
                  width="18"
                  height="18"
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
              </span>
              <span>
                <span className="block text-sm font-bold text-ink">{b.label}</span>
                <span className="block text-xs leading-snug text-muted">
                  {b.value}
                </span>
              </span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
