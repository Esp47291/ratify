/**
 * Soft section background in the style of the hero: two wide grey waves on black
 * with faint diagonal hatching on top. Kept dark so light text on it stays readable.
 * The waves are SVG stretched to the section; the hatching is CSS so its angle stays the same at any size.
 */

export type WavesVariant = "pink" | "green" | "mix";

interface WavesProps {
  /** Unique per page: used to namespace gradient ids */
  id: string;
  variant?: WavesVariant;
  className?: string;
}

// Dark monochrome (2026-12-16): "pink" and "green" are now two greys, kept as names so callers stay the same.
const colors = {
  base: ["#000000", "#050506"],
  pink: ["#0F0F11", "#151517"],
  green: ["#18181B", "#1F1F22"],
};

// Two long waves: an upper one and a lower one, like the hills in the hero.
const upper = "M0 120C260 40 560 30 860 70C1100 102 1300 150 1440 190V620H0Z";
const lower =
  "M0 520C240 470 520 458 800 488C1060 516 1280 566 1440 600V720H0Z";

const HATCH = {
  backgroundImage:
    "repeating-linear-gradient(-14deg, rgba(255,255,255,0.045) 0 1px, transparent 1px 13px)",
} as const;

export default function Waves({
  id,
  variant = "mix",
  className = "",
}: WavesProps) {
  const g = (name: string) => `${id}-${name}`;
  const top = variant === "green" ? colors.green : colors.pink;
  const bottom = variant === "pink" ? colors.pink : colors.green;

  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        focusable="false"
      >
        <defs>
          <linearGradient id={g("base")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={colors.base[0]} />
            <stop offset="1" stopColor={colors.base[1]} />
          </linearGradient>
          <linearGradient id={g("upper")} x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0" stopColor={top[0]} />
            <stop offset="1" stopColor={top[1]} />
          </linearGradient>
          <linearGradient id={g("lower")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={bottom[0]} />
            <stop offset="1" stopColor={bottom[1]} />
          </linearGradient>
          <linearGradient id={g("sheen")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="0.3" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="1440" height="720" fill={`url(#${g("base")})`} />

        <path d={upper} fill={`url(#${g("upper")})`} />
        <path d={upper} fill={`url(#${g("sheen")})`} />

        <path d={lower} fill={`url(#${g("lower")})`} />
        <path d={lower} fill={`url(#${g("sheen")})`} />
      </svg>
      {/* Faint diagonal lines over everything, as in the hero fields */}
      <div className="absolute inset-0" style={HATCH} />
      {/* Fade to the page colour at the bottom, so the next section starts without a hard edge */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[var(--bg)]" />
    </div>
  );
}
