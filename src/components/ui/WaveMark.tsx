type Props = {
  /** Pixel size of the square mark. */
  size?: number;
  className?: string;
};

/**
 * PulseFlow-style "pulse-wave" mark: stacked flowing wave strokes that nest
 * into a droplet/leaf silhouette with a curled tail. Inherits `currentColor`,
 * so colour it via the parent's text colour.
 */
export default function WaveMark({ size = 34, className = "" }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {/* longest wave (top) */}
      <path d="M6 12.5 C11 7.5, 17 7.5, 21.5 12.5 S31 17.5, 34 12.5" />
      {/* middle wave */}
      <path d="M6.5 19.5 C11 14.5, 16.5 14.5, 21 19.5 S29 24, 31 19.5" />
      {/* short wave */}
      <path d="M9 26.5 C13 21.5, 17.5 21.5, 21 26.5 S26.5 30.5, 28.5 26.5" />
      {/* curled tail forming the droplet base */}
      <path d="M9 26.5 C5.5 29.5, 5.5 33.5, 9.5 35.5" />
    </svg>
  );
}
