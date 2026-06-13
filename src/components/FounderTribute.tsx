import { founder } from "@/lib/content";
import Reveal from "./ui/Reveal";
import ArchFrame from "./ui/ArchFrame";

export default function FounderTribute() {
  return (
    <section
      aria-labelledby="founder-heading"
      className="bg-flow-gradient relative overflow-hidden text-paper"
    >
      {/* radar rings emanating from the portrait side */}
      <div
        aria-hidden
        className="flow-radar absolute -left-40 top-1/2 h-[36rem] w-[36rem] -translate-y-1/2 opacity-60"
      />
      {/* dot-grid texture */}
      <div
        aria-hidden
        className="dot-grid absolute inset-0 text-flow-soft opacity-[0.10]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <ArchFrame
            arch
            src="/media/photos/founder.png"
            sizes="(max-width: 1024px) 100vw, 25vw"
            alt="Portrait of Late Shri Bali Charan, founder of the Waste Pickers Welfare Foundation"
            className="mx-auto aspect-[4/5] w-full max-w-sm"
          />
        </Reveal>

        <Reveal delay={0.05}>
          <span className="inline-flex items-center gap-2 rounded-full border border-paper/15 bg-paper/10 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-flow-soft">
            <span aria-hidden className="block h-1.5 w-1.5 rounded-full bg-current" />
            {founder.eyebrow}
          </span>

          <blockquote className="mt-6">
            <p
              id="founder-heading"
              className="font-display text-balance text-2xl font-semibold leading-snug text-paper sm:text-3xl md:text-4xl"
            >
              “{founder.quote}”
            </p>
            <footer className="mt-5 text-sm font-medium text-paper/70">
              — {founder.attribution}
            </footer>
          </blockquote>

          <div className="mt-8 border-t border-paper/15 pt-8">
            <div className="font-display text-xl font-semibold text-paper">
              {founder.name}
            </div>
            <div className="text-sm text-flow-soft">{founder.years}</div>
            <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-paper/75">
              {founder.body}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
