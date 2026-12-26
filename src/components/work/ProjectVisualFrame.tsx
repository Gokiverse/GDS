import Image from "next/image";
import type { PortfolioProject } from "@/types/content";
import { cn } from "@/lib/utils";

export interface ProjectVisualFrameProps {
  project: PortfolioProject;
  aspectClassName?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Renders a real project screenshot via Next.js Image when verified media exists,
 * or a restrained architectural concept graphic when no asset is supplied yet.
 */
export function ProjectVisualFrame({
  project,
  aspectClassName = "aspect-[16/10]",
  sizes = "(max-width: 1024px) 100vw, 50vw",
  priority = false,
  className,
}: ProjectVisualFrameProps) {
  if (project.thumbnail) {
    return (
      <div
        className={cn(
          "relative w-full overflow-hidden bg-background-secondary",
          aspectClassName,
          className,
        )}
      >
        <Image
          src={project.thumbnail}
          alt={project.thumbnailAlt ?? project.title}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-standard)] group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const motifVariant = Number(project.number) % 3;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative w-full overflow-hidden bg-background-secondary",
        aspectClassName,
        className,
      )}
    >
      {/* Subtle Coordinate Grid */}
      <div
        className="absolute inset-0 opacity-60 transition-transform duration-[var(--duration-slow)] ease-[var(--ease-standard)] group-hover:scale-[1.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Category-Tinted Soft Radial Wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, color-mix(in srgb, var(--accent-secondary) 14%, transparent), transparent 66%)",
        }}
      />

      {/* Distinct Geometric Concept Motif */}
      <div className="absolute inset-0 flex items-center justify-center p-8 transition-transform duration-[var(--duration-slow)] ease-[var(--ease-standard)] group-hover:scale-[1.03]">
        {motifVariant === 1 ? (
          <svg
            viewBox="0 0 280 180"
            fill="none"
            className="h-full max-h-40 w-full max-w-xs"
          >
            <rect
              x="24"
              y="22"
              width="232"
              height="136"
              rx="4"
              stroke="var(--border-strong)"
              strokeOpacity="0.6"
              strokeWidth="1"
            />
            <line
              x1="24"
              y1="54"
              x2="256"
              y2="54"
              stroke="var(--border)"
              strokeWidth="1"
            />
            <rect
              x="44"
              y="74"
              width="104"
              height="64"
              stroke="var(--accent-text)"
              strokeOpacity="0.6"
              strokeWidth="1.2"
            />
            <rect
              x="164"
              y="74"
              width="72"
              height="28"
              fill="var(--accent)"
              fillOpacity="0.18"
              stroke="var(--accent-text)"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
            <rect
              x="164"
              y="112"
              width="72"
              height="26"
              stroke="var(--border-strong)"
              strokeOpacity="0.5"
              strokeWidth="1"
            />
          </svg>
        ) : motifVariant === 2 ? (
          <svg
            viewBox="0 0 280 180"
            fill="none"
            className="h-full max-h-40 w-full max-w-xs"
          >
            <circle
              cx="140"
              cy="90"
              r="62"
              stroke="var(--border-strong)"
              strokeOpacity="0.55"
              strokeWidth="1"
            />
            <circle
              cx="140"
              cy="90"
              r="38"
              stroke="var(--accent-text)"
              strokeOpacity="0.65"
              strokeWidth="1.2"
              strokeDasharray="5 5"
            />
            <rect
              x="128"
              y="78"
              width="24"
              height="24"
              transform="rotate(45 140 90)"
              fill="var(--accent)"
              fillOpacity="0.85"
            />
          </svg>
        ) : (
          <svg
            viewBox="0 0 280 180"
            fill="none"
            className="h-full max-h-40 w-full max-w-xs"
          >
            <polygon
              points="140,22 220,90 140,158 60,90"
              stroke="var(--border-strong)"
              strokeOpacity="0.6"
              strokeWidth="1"
            />
            <polygon
              points="140,46 192,90 140,134 88,90"
              stroke="var(--accent-text)"
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
            <circle cx="140" cy="90" r="5" fill="var(--accent)" />
          </svg>
        )}
      </div>

      {/* Technical Slot Labels */}
      <div className="gv-tech absolute left-4 top-4 text-foreground-secondary">
        PROJECT {project.number}
      </div>
      <div className="gv-tech absolute bottom-4 right-4 text-foreground-secondary">
        CONCEPT VISUAL
      </div>
    </div>
  );
}
