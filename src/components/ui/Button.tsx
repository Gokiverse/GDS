import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

export interface ButtonProps extends ComponentPropsWithRef<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-accent-foreground border border-transparent hover:bg-accent-hover active:bg-accent-active",
  secondary:
    "bg-surface-elevated text-foreground border border-border hover:bg-surface-hover active:bg-surface-hover",
  outline:
    "bg-transparent text-foreground border border-border-strong hover:bg-surface-elevated hover:border-foreground active:bg-surface-hover",
  ghost:
    "bg-transparent text-foreground border border-transparent hover:bg-surface-elevated active:bg-surface-hover",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[0.9375rem]",
  lg: "h-12 px-7 text-[0.9375rem]",
};

export function buttonVariants({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}): string {
  return cn(
    "gv-button-text inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm",
    "transition-[background-color,border-color,color,transform] duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
    "active:scale-[0.98]",
    "disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && "w-full",
    className,
  );
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, size, fullWidth, className })}
      {...props}
    />
  );
}
