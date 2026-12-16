/**
 * Decorative space scene used as a background under hero panels and cards:
 * a night sky with stars and a faint grey nebula, and the edge of a big planet
 * rising from the bottom with a thin lit atmosphere. Monochrome, to match the dark theme.
 * Pure SVG, no images: light, sharp at any size and free of licensing questions.
 * A few stars twinkle (CSS `.twinkle` in globals.css, off with reduced motion and on weak devices).
 */

export type LandscapeVariant = "meadow" | "blush" | "dawn" | "sage";

interface Scene {
  /** Sky: top, horizon */
  sky: [string, string];
  /** Nebula glows: x, y, radius, opacity (in the 1440x720 box) */
  nebula: [number, number, number, number][];
  /** Planet surface: lit side, dark side */
  planet: [string, string];
  /** Height of the planet's top above the bottom edge */
  rise: number;
  /** Small moon: x, y, radius; or none */
  moon?: [number, number, number];
  /** A distant ringed planet: x, y, radius; or none */
  ringed?: [number, number, number];
  /** Shifts the star pattern so pages don't share the same sky */
  seed: number;
}

// Variant names are kept from the earlier landscapes so callers stay the same.
const scenes: Record<LandscapeVariant, Scene> = {
  // Home hero: the widest view, with a moon and a ringed planet
  meadow: {
    sky: ["#000000", "#121214"],
    nebula: [
      [360, 170, 420, 0.07],
      [1120, 260, 360, 0.05],
    ],
    planet: ["#3A3A3F", "#0B0B0C"],
    rise: 190,
    moon: [1210, 130, 30],
    ringed: [210, 210, 16],
    seed: 1,
  },
  // Lightest planet
  blush: {
    sky: ["#000000", "#151518"],
    nebula: [[900, 200, 460, 0.08]],
    planet: ["#45454B", "#0E0E10"],
    rise: 210,
    moon: [300, 150, 24],
    seed: 2,
  },
  // Contacts and the contact card on the home page
  dawn: {
    sky: ["#000000", "#141416"],
    nebula: [
      [520, 220, 380, 0.07],
      [1180, 140, 260, 0.05],
    ],
    planet: ["#404045", "#0C0C0D"],
    rise: 230,
    moon: [1120, 160, 26],
    seed: 3,
  },
  // Quietest, for pages with a lot of text
  sage: {
    sky: ["#000000", "#0F0F11"],
    nebula: [[720, 160, 520, 0.05]],
    planet: ["#2E2E33", "#09090A"],
    rise: 170,
    ringed: [1180, 170, 14],
    seed: 4,
  },
};

/** Small deterministic random generator, so the server and the browser draw the same sky. */
function stars(seed: number, count: number) {
  let s = seed * 9301 + 49297;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: count }, (_, i) => ({
    x: Math.round(rnd() * 1440),
    y: Math.round(rnd() * 520),
    r: +(0.5 + rnd() * rnd() * 1.4).toFixed(2),
    o: +(0.35 + rnd() * 0.6).toFixed(2),
    twinkle: i % 7 === 0,
    delay: +(rnd() * 4).toFixed(2),
  }));
}

interface LandscapeProps {
  /** Unique per page: used to namespace gradient ids */
  id: string;
  variant?: LandscapeVariant;
  className?: string;
}

export default function Landscape({ id, variant = "meadow", className = "" }: LandscapeProps) {
  const sc = scenes[variant];
  const g = (name: string) => `${id}-${name}`;
  const R = 1500;
  const cy = 720 - sc.rise + R;

  return (
    <svg
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMax slice"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={g("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sc.sky[0]} />
          <stop offset="0.85" stopColor={sc.sky[1]} />
        </linearGradient>
        <radialGradient id={g("nebula")}>
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="0.45" stopColor="#FFFFFF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        {/* Lit from the upper left */}
        <radialGradient id={g("planet")} cx="0.35" cy="0" r="0.55">
          <stop offset="0" stopColor={sc.planet[0]} />
          <stop offset="1" stopColor={sc.planet[1]} />
        </radialGradient>
        {/* Faint bands across the planet, like cloud belts */}
        <pattern id={g("bands")} width="40" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(-4)">
          <rect width="40" height="1.2" fill="#FFFFFF" fillOpacity="0.05" />
          <rect y="9" width="40" height="0.8" fill="#FFFFFF" fillOpacity="0.03" />
        </pattern>
        <radialGradient id={g("moon")} cx="0.3" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#D2D2CC" />
          <stop offset="1" stopColor="#3A3A3F" />
        </radialGradient>
        <radialGradient id={g("atmo")} cx="720" cy={cy} r={R + 60} gradientUnits="userSpaceOnUse">
          <stop offset={(R - 4) / (R + 60)} stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset={R / (R + 60)} stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset={(R + 14) / (R + 60)} stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1440" height="720" fill={`url(#${g("sky")})`} />
      {sc.nebula.map(([x, y, r, o], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={`url(#${g("nebula")})`} opacity={o} />
      ))}

      {stars(sc.seed, 90).map((st, i) => (
        <circle
          key={i}
          cx={st.x}
          cy={st.y}
          r={st.r}
          fill="#FFFFFF"
          opacity={st.o}
          className={st.twinkle ? "twinkle" : undefined}
          style={st.twinkle ? { animationDelay: `${st.delay}s` } : undefined}
        />
      ))}

      {sc.ringed && (
        <g transform={`translate(${sc.ringed[0]} ${sc.ringed[1]}) rotate(-18)`} opacity="0.85">
          <ellipse rx={sc.ringed[2] * 2.3} ry={sc.ringed[2] * 0.55} fill="none" stroke="#8A898F" strokeWidth="1.2" />
          <circle r={sc.ringed[2]} fill={`url(#${g("moon")})`} />
          {/* Front half of the ring, drawn over the planet */}
          <path
            d={`M ${-sc.ringed[2] * 2.3} 0 A ${sc.ringed[2] * 2.3} ${sc.ringed[2] * 0.55} 0 0 0 ${sc.ringed[2] * 2.3} 0`}
            fill="none"
            stroke="#B5B4BA"
            strokeWidth="1.2"
          />
        </g>
      )}

      {sc.moon && (
        <g>
          <circle cx={sc.moon[0]} cy={sc.moon[1]} r={sc.moon[2] * 2.6} fill={`url(#${g("nebula")})`} opacity="0.1" />
          <circle cx={sc.moon[0]} cy={sc.moon[1]} r={sc.moon[2]} fill={`url(#${g("moon")})`} />
          <circle cx={sc.moon[0] - sc.moon[2] * 0.3} cy={sc.moon[1] - sc.moon[2] * 0.2} r={sc.moon[2] * 0.18} fill="#000000" opacity="0.18" />
          <circle cx={sc.moon[0] + sc.moon[2] * 0.25} cy={sc.moon[1] + sc.moon[2] * 0.3} r={sc.moon[2] * 0.12} fill="#000000" opacity="0.15" />
        </g>
      )}

      {/* The planet: an atmosphere glow (a gradient ring, no blur filter: cheap on phones), the body, bands and a thin rim */}
      <circle cx="720" cy={cy} r={R + 60} fill={`url(#${g("atmo")})`} />
      <circle cx="720" cy={cy} r={R} fill={`url(#${g("planet")})`} />
      <circle cx="720" cy={cy} r={R} fill={`url(#${g("bands")})`} />
      <circle cx="720" cy={cy} r={R} fill="none" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.2" />
    </svg>
  );
}
