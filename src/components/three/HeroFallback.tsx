/**
 * Lightweight static architectural fallback matching the 3D G-monogram silhouette.
 * Renders immediately during SSR, chunk loading, reduced-motion fallbacks, or when WebGL is unavailable.
 */
export function HeroFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center"
    >
      <svg
        viewBox="0 0 360 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[78%] w-[78%] max-w-[20rem]"
      >
        {/* Outer Precision Orbital Rings */}
        <ellipse
          cx="180"
          cy="180"
          rx="148"
          ry="58"
          transform="rotate(-24 180 180)"
          stroke="var(--accent-text)"
          strokeOpacity="0.38"
          strokeWidth="1.25"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="132"
          ry="48"
          transform="rotate(28 180 180)"
          stroke="var(--border-strong)"
          strokeOpacity="0.55"
          strokeWidth="1"
        />

        {/* Architectural G-Monogram Frame */}
        <path
          d="M236 122C222 103 199 92 173 92C125 92 88 130 88 180C88 230 125 268 175 268C222 268 256 235 262 190V170H178V200H225C218 223 199 236 175 236C144 236 122 212 122 180C122 148 144 124 174 124C191 124 206 131 216 144L236 122Z"
          fill="var(--surface-elevated)"
          stroke="var(--border-strong)"
          strokeWidth="1.5"
        />

        {/* Accent Crossbar Signal */}
        <rect
          x="178"
          y="170"
          width="84"
          height="30"
          rx="2"
          fill="var(--accent)"
          fillOpacity="0.92"
        />

        {/* Precision Corner Nodes */}
        <circle cx="52" cy="236" r="3" fill="var(--accent-text)" />
        <circle cx="308" cy="124" r="3" fill="var(--accent-text)" />
        <circle cx="180" cy="48" r="2" fill="var(--border-strong)" />
      </svg>
    </div>
  );
}
