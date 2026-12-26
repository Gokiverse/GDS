import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

export type CardVariant = "default" | "elevated" | "outlined";
export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps extends ComponentPropsWithoutRef<"div"> {
  variant?: CardVariant;
  padding?: CardPadding;
  interactive?: boolean;
  as?: ElementType;
}

const variantClasses: Record<CardVariant, string> = {
  default: "bg-surface border border-border",
  elevated: "bg-surface-elevated border border-border",
  outlined: "bg-transparent border border-border-strong",
};

const paddingClasses: Record<CardPadding, string> = {
  none: "",
  sm: "p-[var(--card-padding-sm)]",
  md: "p-[var(--card-padding-md)]",
  lg: "p-[var(--card-padding-lg)]",
};

export function Card({
  variant = "default",
  padding = "md",
  interactive = false,
  as: Component = "div",
  className,
  ...props
}: CardProps) {
  return (
    <Component
      className={cn(
        "rounded-md text-foreground",
        variantClasses[variant],
        paddingClasses[padding],
        interactive &&
          "transition-[background-color,border-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-standard)] hover:border-border-strong hover:shadow-[var(--shadow-md)] hover:-translate-y-0.5",
        className,
      )}
      {...props}
    />
  );
}
