import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  heading: string;
  intro?: string;
  /** Heading element id, used for aria-labelledby on the section. */
  id?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Section intro: a pill eyebrow chip + bold geometric display heading.
 * The pill echoes PulseFlow's "Technology" tag treatment.
 */
export default function SectionHeading({
  eyebrow,
  heading,
  intro,
  id,
  align = "left",
  tone = "light",
  className = "",
}: Props) {
  const isCenter = align === "center";
  const headingColor = tone === "dark" ? "text-paper" : "text-ink";
  const introColor = tone === "dark" ? "text-paper/70" : "text-muted";
  const pillClass =
    tone === "dark"
      ? "border-paper/15 bg-paper/10 text-flow-soft"
      : "border-flow/15 bg-flow-pale text-flow";

  return (
    <Reveal
      className={`flex max-w-2xl flex-col gap-4 ${
        isCenter ? "mx-auto items-center text-center" : "items-start"
      } ${className}`}
    >
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] ${pillClass}`}
      >
        <span aria-hidden className="block h-1.5 w-1.5 rounded-full bg-current" />
        {eyebrow}
      </span>
      <h2
        id={id}
        className={`font-display text-balance text-3xl font-bold leading-[1.08] sm:text-4xl md:text-[2.75rem] ${headingColor}`}
      >
        {heading}
      </h2>
      {intro ? (
        <p className={`text-pretty text-base leading-relaxed sm:text-lg ${introColor}`}>
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
