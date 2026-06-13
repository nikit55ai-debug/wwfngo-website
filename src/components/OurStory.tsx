import { story } from "@/lib/content";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import ArchFrame from "./ui/ArchFrame";

export default function OurStory() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="bg-mist"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <SectionHeading
            id="story-heading"
            eyebrow={story.eyebrow}
            heading={story.heading}
          />
          <div className="mt-6 flex flex-col gap-4">
            {story.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.05} as="div">
                <p className="text-pretty text-base leading-relaxed text-ink/80 sm:text-lg">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-9 grid grid-cols-3 gap-4" delay={0.1}>
            {story.pillars.map((pill) => (
              <div
                key={pill.label}
                className="rounded-2xl border border-line bg-paper p-4"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-flow">
                  {pill.label}
                </div>
                <div className="mt-1.5 text-sm font-semibold leading-snug text-ink">
                  {pill.value}
                </div>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal className="order-1 lg:order-2">
          <ArchFrame
            arch
            src="/media/ngo_photo.jpg"
            sizes="(max-width: 1024px) 100vw, 33vw"
            alt="Waste Pickers Welfare Foundation team working alongside the community"
            className="mx-auto aspect-[4/5] w-full max-w-md"
          />
        </Reveal>
      </div>
    </section>
  );
}
