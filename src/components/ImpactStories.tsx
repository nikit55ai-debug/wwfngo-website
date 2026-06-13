import { stories } from "@/lib/content";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

function Avatar({ alt }: { alt: string }) {
  // A small brand portrait stand-in (silhouette), not a letter badge.
  return (
    <span
      role="img"
      aria-label={alt}
      data-swap="real-photo"
      className="block h-12 w-12 shrink-0 overflow-hidden rounded-full border border-line"
    >
      <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden>
        <rect width="48" height="48" fill="#EAF1FE" />
        <circle cx="24" cy="19" r="8" fill="#1B4DE4" opacity="0.85" />
        <path d="M9 44a15 15 0 0 1 30 0Z" fill="#1B4DE4" opacity="0.85" />
      </svg>
    </span>
  );
}

export default function ImpactStories() {
  return (
    <section id="stories" aria-labelledby="stories-heading" className="bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <SectionHeading
          id="stories-heading"
          eyebrow={stories.eyebrow}
          heading={stories.heading}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {stories.items.map((s, i) => (
            <Reveal
              key={s.name}
              as="article"
              delay={i * 0.07}
              className="flex h-full flex-col rounded-3xl border border-line bg-mist p-8 transition-colors hover:border-flow/30"
            >
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                aria-hidden
                className="text-flow"
              >
                <path
                  d="M16 10c-5 2-8 6-8 12v8h10V20h-6c0-4 2-6 6-7l-2-3Zm16 0c-5 2-8 6-8 12v8h10V20h-6c0-4 2-6 6-7l-2-3Z"
                  fill="currentColor"
                />
              </svg>
              <blockquote className="mt-5 flex-1">
                <p className="text-pretty text-[1.05rem] leading-relaxed text-ink/85">
                  {s.quote}
                </p>
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                <Avatar alt={`Portrait of ${s.name}, ${s.role}`} />
                <span>
                  <span className="block font-semibold text-ink">{s.name}</span>
                  <span className="block text-sm text-muted">{s.role}</span>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
