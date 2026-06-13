import Image from "next/image";
import { gallery } from "@/lib/content";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

// Slight per-card tilt so the row reads like scattered prints on a roll.
const TILT = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "rotate-0", "rotate-1"];

export default function CommunityGallery() {
  // Duplicate the set once so the -50% marquee loops seamlessly.
  const reel = [...gallery.items, ...gallery.items];

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="bg-mist">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <SectionHeading
          id="gallery-heading"
          eyebrow={gallery.eyebrow}
          heading={gallery.heading}
          intro={gallery.intro}
        />
      </div>

      {/* Full-bleed viewport with faded edges; pauses on hover/focus. */}
      <Reveal
        as="div"
        className="camera-roll-viewport group relative overflow-hidden pb-24 md:pb-32 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
      >
        <ul className="camera-roll-track flex w-max gap-6 px-6">
          {reel.map((item, i) => (
            <li
              key={i}
              aria-hidden={i >= gallery.items.length}
              className={`shrink-0 ${TILT[i % TILT.length]} transition-transform duration-300 hover:rotate-0 hover:scale-[1.03]`}
            >
              {/* Polaroid frame — photo on top, thick white border below. */}
              <figure className="w-[16rem] rounded-[0.5rem] bg-paper p-3 pb-12 shadow-[0_18px_40px_-12px_rgba(11,21,51,0.35)] ring-1 ring-line sm:w-[20rem]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[0.25rem] bg-mist">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 16rem, 20rem"
                    className="object-cover"
                  />
                </div>
              </figure>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
