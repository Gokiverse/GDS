import { cn } from "@/lib/utils";

export interface BrandMarkProps {
  className?: string;
}

/**
 * Clean geometric GR monogram mark for GOKIVERSE.
 * Scales crisply across light and dark themes via semantic CSS tokens.
 */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 44 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-7 w-auto shrink-0", className)}
    >
      {/* Stylized G */}
      <path
        d="M20.8 8.8C19 6.5 16.2 5 12.9 5C7.1 5 2.6 9.9 2.6 16C2.6 22.1 7.1 27 13 27C17.9 27 21.6 23.8 22.5 19H13.2V14.8H27V16.6C27 24.1 21.2 30.2 13 30.2"
        stroke="var(--fg)"
        strokeWidth="3.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
        transform="translate(0 -1) scale(0.95 0.92)"
      />
      {/* Interlocking Royal/Electric Blue R */}
      <path
        d="M23.5 14.5H31.5C34.8 14.5 36.8 12.9 36.8 10.3C36.8 7.7 34.8 6.2 31.5 6.2H23.5V26.2M30.2 14.5L38 26.2"
        stroke="var(--accent-secondary)"
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        transform="translate(2 0)"
      />
    </svg>
  );
}
