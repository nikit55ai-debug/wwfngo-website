import Image from "next/image";

type Props = {
  /** Alt text — describes the photo (or the placeholder illustration). */
  alt: string;
  /** When set, renders a real photo (object-cover) instead of the illustration. */
  src?: string;
  /** next/image sizes hint for responsive loading. */
  sizes?: string;
  /** Eager-load above-the-fold images. */
  priority?: boolean;
  /** Toggles a larger, signature rounded frame vs. the standard card radius. */
  arch?: boolean;
  /** 0–3, slightly varies the composition so grids aren't identical. */
  variant?: number;
  className?: string;
};

const TONES = [
  { from: "#2E63FF", to: "#0B1F66" },
  { from: "#1B4DE4", to: "#081542" },
  { from: "#3D74FF", to: "#0B1F66" },
  { from: "#1B4DE4", to: "#10286E" },
];

/**
 * Designed brand placeholder — a PulseFlow blue "flow field" illustration
 * (radar rings, dot-grid, wave) standing in for field photography. Swap the
 * inner illustration for a <next/image> when real photos are available.
 * Marked via data-swap for easy find.
 */
export default function ArchFrame({
  alt,
  src,
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority = false,
  arch = false,
  variant = 0,
  className = "",
}: Props) {
  const t = TONES[variant % TONES.length];
  const radius = arch ? "rounded-[2.5rem]" : "rounded-3xl";

  if (src) {
    return (
      <div
        className={`relative isolate overflow-hidden border border-line bg-mist ${radius} ${className}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      data-swap="real-photo"
      className={`relative isolate overflow-hidden border border-line ${radius} ${className}`}
    >
      {/* SWAP: replace this illustration block with <Image src=... alt={alt} /> */}
      <svg
        aria-hidden
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id={`bg-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={t.from} />
            <stop offset="100%" stopColor={t.to} />
          </linearGradient>
          <radialGradient id={`glow-${variant}`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#5B9BF5" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#5B9BF5" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="300" fill={`url(#bg-${variant})`} />

        {/* Radar rings */}
        <g fill="none" stroke="#9FC2FF" strokeOpacity="0.22" strokeWidth="1.5">
          {[40, 80, 120, 160].map((r) => (
            <circle key={r} cx="200" cy="150" r={r} />
          ))}
        </g>
        <circle cx="200" cy="150" r="150" fill={`url(#glow-${variant})`} />

        {/* Dot-grid texture */}
        <g fill="#CFE0FF" opacity="0.18">
          {Array.from({ length: 9 }).map((_, r) =>
            Array.from({ length: 13 }).map((_, c) => (
              <circle key={`${r}-${c}`} cx={16 + c * 30} cy={20 + r * 32} r="1.5" />
            )),
          )}
        </g>

        {/* Flowing wave strokes — the pulse */}
        <g
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.9"
          strokeWidth="5"
          strokeLinecap="round"
        >
          <path d="M70 130 C120 95, 180 95, 230 130 S330 165, 360 130" />
          <path d="M80 165 C125 135, 175 135, 220 165 S305 195, 330 165" strokeOpacity="0.6" />
          <path d="M95 198 C135 173, 180 173, 215 198 S280 222, 300 198" strokeOpacity="0.35" />
        </g>
      </svg>
    </div>
  );
}
