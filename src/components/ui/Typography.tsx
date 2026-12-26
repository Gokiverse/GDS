import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export type HeadingTag = "h1" | "h2" | "h3" | "h4";
export type HeadingVariant = "display" | "h1" | "h2" | "h3" | "h4";
export type TextVariant = "lead" | "body" | "small" | "eyebrow" | "tech";
export type TextTone = "primary" | "secondary" | "accent";
export type TextMeasure = "none" | "reading" | "lead" | "tight";

export interface HeadingProps extends ComponentPropsWithoutRef<"h2"> {
  as?: HeadingTag;
  variant?: HeadingVariant;
}

const headingVariantClasses: Record<HeadingVariant, string> = {
  display: "gv-display",
  h1: "gv-h1",
  h2: "gv-h2",
  h3: "gv-h3",
  h4: "gv-h4",
};

export function Heading({
  as = "h2",
  variant = as,
  className,
  ...props
}: HeadingProps) {
  const Tag = as;

  return (
    <Tag
      className={cn("text-foreground", headingVariantClasses[variant], className)}
      {...props}
    />
  );
}

export interface TextProps extends ComponentPropsWithoutRef<"p"> {
  as?: "p" | "span" | "div";
  variant?: TextVariant;
  tone?: TextTone;
  measure?: TextMeasure;
}

const textVariantClasses: Record<TextVariant, string> = {
  lead: "gv-body-lg",
  body: "gv-body",
  small: "gv-body-sm",
  eyebrow: "gv-eyebrow",
  tech: "gv-tech",
};

const textToneClasses: Record<TextTone, string> = {
  primary: "text-foreground",
  secondary: "text-foreground-secondary",
  accent: "text-accent-text",
};

const measureClasses: Record<TextMeasure, string> = {
  none: "",
  reading: "max-w-[var(--measure-reading)]",
  lead: "max-w-[var(--measure-lead)]",
  tight: "max-w-[var(--measure-tight)]",
};

export function Text({
  as = "p",
  variant = "body",
  tone = "primary",
  measure = "none",
  className,
  ...props
}: TextProps) {
  const Tag = as;

  return (
    <Tag
      className={cn(
        textVariantClasses[variant],
        textToneClasses[tone],
        measureClasses[measure],
        className,
      )}
      {...props}
    />
  );
}
