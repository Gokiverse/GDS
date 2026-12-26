import { cn } from "@/lib/utils";

export interface TextRevealProps {
  lines: readonly string[];
  className?: string;
}

/**
 * Renders masked semantic heading lines ready for GSAP hero typography reveals.
 * Keeps real readable HTML text intact for SEO, screen readers, and fast LCP.
 */
export function TextReveal({ lines, className }: TextRevealProps) {
  return (
    <span className={cn("block", className)}>
      {lines.map((line, index) => (
        <span
          key={`${index}-${line}`}
          className="block overflow-hidden pb-[0.06em]"
        >
          <span data-hero-line className="block will-change-transform">
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}
