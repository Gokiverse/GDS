import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

export type SectionSurface = "default" | "secondary" | "none";
export type SectionSpacing = "none" | "sm" | "md" | "lg";

export interface SectionProps extends ComponentPropsWithoutRef<"section"> {
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  bordered?: boolean;
  as?: ElementType;
}

const surfaceClasses: Record<SectionSurface, string> = {
  default: "bg-background text-foreground",
  secondary: "bg-background-secondary text-foreground",
  none: "",
};

const spacingClasses: Record<SectionSpacing, string> = {
  none: "",
  sm: "py-[var(--section-py-sm)]",
  md: "py-[var(--section-py-md)]",
  lg: "py-[var(--section-py-lg)]",
};

export function Section({
  surface = "default",
  spacing = "md",
  bordered = false,
  as: Component = "section",
  className,
  ...props
}: SectionProps) {
  return (
    <Component
      className={cn(
        "relative w-full",
        surfaceClasses[surface],
        spacingClasses[spacing],
        bordered && "border-b border-border",
        className,
      )}
      {...props}
    />
  );
}
