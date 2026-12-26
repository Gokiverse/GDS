import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

export type ContainerSize = "narrow" | "default" | "wide";

export interface ContainerProps extends ComponentPropsWithoutRef<"div"> {
  size?: ContainerSize;
  as?: ElementType;
}

const sizeClasses: Record<ContainerSize, string> = {
  narrow: "max-w-[var(--container-narrow)]",
  default: "max-w-[var(--container-max)]",
  wide: "max-w-[var(--container-wide)]",
};

export function Container({
  size = "default",
  as: Component = "div",
  className,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full px-[var(--container-px)]",
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
