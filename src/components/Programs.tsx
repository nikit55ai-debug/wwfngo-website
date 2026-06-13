import Image from "next/image";
import { programs } from "@/lib/content";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

// One line icon per program, in content order. Consistent 1.8 stroke weight.
const icons = [
  // Foundational Education — open book
  <path key="book" d="M12 6c-2-1.4-4.5-2-7-2v13c2.5 0 5 .6 7 2 2-1.4 4.5-2 7-2V4c-2.5 0-5 .6-7 2Zm0 0v13" />,
  // School Enrollment — graduation cap
  <>
    <path key="a" d="M3 9l9-4 9 4-9 4-9-4Z" />
    <path key="b" d="M7 11v4c0 1.1 2.2 2.5 5 2.5s5-1.4 5-2.5v-4" />
  </>,
  // Health & Awareness — heart + plus
  <>
    <path key="a" d="M12 20s-7-4.4-7-9.5A3.5 3.5 0 0 1 12 8a3.5 3.5 0 0 1 7 2.5C19 15.6 12 20 12 20Z" />
    <path key="b" d="M12 9.5v4M10 11.5h4" />
  </>,
  // Women Empowerment — people
  <>
    <circle key="a" cx="9" cy="8" r="3" />
    <path key="b" d="M3.5 20a5.5 5.5 0 0 1 11 0M16 6a3 3 0 0 1 0 6M16.5 14c2.5.4 4 2 4 4" />
  </>,
  // Skill Development — wrench
  <path key="tool" d="M14.5 5.5a4 4 0 0 0-5.3 5L4 15.7 8.3 20l5.2-5.2a4 4 0 0 0 5-5.3l-2.6 2.6-2.1-2.1 2.6-2.6Z" />,
  // Community Development — hands / support
  <path key="hand" d="M4 11l3-3 3 3M7 8v8a2 2 0 0 0 2 2h7a3 3 0 0 0 3-3v-3a2 2 0 0 0-4 0M20 11l-3-3-3 3" />,
];

export default function Programs() {
  return (
    <section id="programs" aria-labelledby="programs-heading" className="bg-mist">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <SectionHeading
          id="programs-heading"
          eyebrow={programs.eyebrow}
          heading={programs.heading}
          intro={programs.intro}
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.items.map((p, i) => (
            <Reveal
              key={p.title}
              as="article"
              delay={(i % 3) * 0.06}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-flow/50 hover:shadow-[0_24px_48px_-24px_rgba(27,77,228,0.35)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-0 left-7 flex h-12 w-12 translate-y-1/2 items-center justify-center rounded-xl bg-flow text-paper shadow-[0_8px_20px_-8px_rgba(27,77,228,0.7)]">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    {icons[i]}
                  </svg>
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7 pt-9">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {p.title}
                  </h3>
                </div>
                <span className="mt-1 inline-block w-fit rounded-full bg-flow-pale px-2.5 py-0.5 text-xs font-semibold text-flow">
                  {p.stat}
                </span>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
