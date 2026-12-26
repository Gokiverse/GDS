export interface ColorSwatch {
  readonly name: string;
  readonly token: string;
  readonly hex: string;
  readonly usage: string;
  readonly contrast?: string;
}

export interface TypeSpecimen {
  readonly label: string;
  readonly className: string;
  readonly font: string;
  readonly size: string;
  readonly weight: string;
  readonly tracking: string;
  readonly sample: string;
}

export interface SpacingToken {
  readonly name: string;
  readonly token: string;
  readonly value: string;
  readonly pixels: number;
}

export const brandIdentity = {
  name: "GOKIVERSE",
  tagline: "Build ideas, Make them work.",
  category: "Creative Digital Agency & Software Company",
  concept: "Ideas into Digital Reality.",
  direction: "Creative Hybrid — 3D + Motion + Typography",
  positioning:
    "GOKIVERSE transforms bold ideas into powerful digital experiences through technology, creativity and innovation.",
  services: [
    "Web Development",
    "Mobile App Development",
    "Digital Marketing",
    "UI/UX Design",
    "Software Development",
    "AI & Automation",
    "Cloud & IT Solutions",
    "Branding & Creative Design",
  ],
} as const;

export const brandColors: readonly ColorSwatch[] = [
  {
    name: "Deep Navy",
    token: "--brand-deep-navy",
    hex: "#080D1B",
    usage: "Primary dark canvas & brand anchor",
    contrast: "19.38:1 vs #FFFFFF (AAA)",
  },
  {
    name: "Royal Blue",
    token: "--brand-royal-blue",
    hex: "#2457E6",
    usage: "Primary CTA & light-theme accent text",
    contrast: "5.86:1 vs #FFFFFF (AA)",
  },
  {
    name: "Electric Blue",
    token: "--brand-electric-blue",
    hex: "#4D8DFF",
    usage: "Dark-theme accent text & highlight",
    contrast: "6.06:1 vs #080D1B (AA)",
  },
];

export const lightThemeColors: readonly ColorSwatch[] = [
  {
    name: "Background",
    token: "--bg",
    hex: "#FFFFFF",
    usage: "Primary page background",
  },
  {
    name: "Secondary Background",
    token: "--bg-secondary",
    hex: "#F4F6FA",
    usage: "Subtle surface & alternating bands",
  },
  {
    name: "Primary Text",
    token: "--fg",
    hex: "#151A27",
    usage: "Headings & body copy",
    contrast: "17.37:1 on #FFFFFF (AAA)",
  },
  {
    name: "Secondary Text",
    token: "--fg-secondary",
    hex: "#656D7D",
    usage: "Supporting copy & captions",
    contrast: "5.20:1 on #FFFFFF (AA)",
  },
  {
    name: "Border (Divider)",
    token: "--border",
    hex: "#E5E8EF",
    usage: "Decorative hairlines & card rules",
  },
  {
    name: "Border Strong (UI)",
    token: "--border-strong",
    hex: "#7A8396",
    usage: "Outline buttons & control edges",
    contrast: "3.81:1 on #FFFFFF (UI)",
  },
  {
    name: "Primary Accent",
    token: "--accent",
    hex: "#2457E6",
    usage: "Primary actions & links",
    contrast: "5.86:1 w/ #FFFFFF (AA)",
  },
  {
    name: "Accent Soft",
    token: "--accent-soft",
    hex: "#EEF3FE",
    usage: "Subtle accent surfaces & tags",
    contrast: "6.94:1 w/ #1B46C4 (AA)",
  },
];

export const darkThemeColors: readonly ColorSwatch[] = [
  {
    name: "Background",
    token: "--bg",
    hex: "#080D1B",
    usage: "Primary dark canvas",
  },
  {
    name: "Secondary Background",
    token: "--bg-secondary",
    hex: "#10182A",
    usage: "Cards & alternating sections",
  },
  {
    name: "Primary Text",
    token: "--fg",
    hex: "#FFFFFF",
    usage: "Headings & body copy",
    contrast: "19.38:1 on #080D1B (AAA)",
  },
  {
    name: "Secondary Text",
    token: "--fg-secondary",
    hex: "#9299A9",
    usage: "Supporting copy & captions",
    contrast: "6.78:1 on #080D1B (AA)",
  },
  {
    name: "Border (Divider)",
    token: "--border",
    hex: "#263149",
    usage: "Decorative hairlines & card rules",
  },
  {
    name: "Border Strong (UI)",
    token: "--border-strong",
    hex: "#5E7196",
    usage: "Outline buttons & control edges",
    contrast: "3.95:1 on #080D1B (UI)",
  },
  {
    name: "Accent Text",
    token: "--accent-text",
    hex: "#4D8DFF",
    usage: "Accessible dark-mode accent text",
    contrast: "6.06:1 on #080D1B (AA)",
  },
  {
    name: "Accent Soft",
    token: "--accent-soft",
    hex: "#132142",
    usage: "Subtle dark accent surfaces",
    contrast: "6.59:1 w/ #75A7FF (AA)",
  },
];

export const typeSpecimens: readonly TypeSpecimen[] = [
  {
    label: "Display / Hero",
    className: "gv-display",
    font: "Space Grotesk",
    size: "clamp(2.75rem, 6vw+0.5rem, 5.5rem)",
    weight: "600",
    tracking: "-0.04em",
    sample: "Ideas into Digital Reality.",
  },
  {
    label: "H1",
    className: "gv-h1",
    font: "Space Grotesk",
    size: "clamp(2.25rem, 4vw+0.5rem, 4rem)",
    weight: "600",
    tracking: "-0.03em",
    sample: "Build ideas, Make them work.",
  },
  {
    label: "H2",
    className: "gv-h2",
    font: "Space Grotesk",
    size: "clamp(1.75rem, 2.75vw+0.5rem, 2.75rem)",
    weight: "600",
    tracking: "-0.025em",
    sample: "Precision engineering meets creative direction.",
  },
  {
    label: "H3",
    className: "gv-h3",
    font: "Space Grotesk",
    size: "clamp(1.375rem, 1.5vw+0.5rem, 1.875rem)",
    weight: "500",
    tracking: "-0.02em",
    sample: "Scalable architecture for modern digital products",
  },
  {
    label: "H4",
    className: "gv-h4",
    font: "Space Grotesk",
    size: "clamp(1.125rem, 0.75vw+0.75rem, 1.375rem)",
    weight: "500",
    tracking: "-0.015em",
    sample: "Design Systems & Interactive Engineering",
  },
  {
    label: "Body Large",
    className: "gv-body-lg",
    font: "Inter",
    size: "clamp(1.0625rem, 0.35vw+0.95rem, 1.25rem)",
    weight: "400",
    tracking: "0em",
    sample:
      "GOKIVERSE transforms bold ideas into powerful digital experiences through technology, creativity and innovation.",
  },
  {
    label: "Body Regular",
    className: "gv-body",
    font: "Inter",
    size: "1rem (16px)",
    weight: "400",
    tracking: "0em",
    sample:
      "Designed for clarity, rhythm, and enduring visual hierarchy across startups, growing companies, and established enterprises.",
  },
  {
    label: "Body Small",
    className: "gv-body-sm",
    font: "Inter",
    size: "0.875rem (14px)",
    weight: "400",
    tracking: "0em",
    sample:
      "Supporting metadata, secondary captions, and concise technical documentation.",
  },
  {
    label: "Eyebrow / Section Label",
    className: "gv-eyebrow",
    font: "JetBrains Mono",
    size: "0.75rem (12px)",
    weight: "500",
    tracking: "0.12em",
    sample: "02 / Brand Identity & Design System",
  },
  {
    label: "Technical Label",
    className: "gv-tech",
    font: "JetBrains Mono",
    size: "0.75rem (12px)",
    weight: "400",
    tracking: "0.04em",
    sample: "TOKEN: --accent · CONTRAST: 5.86:1 · WCAG AA",
  },
  {
    label: "Navigation Text",
    className: "gv-nav",
    font: "Inter",
    size: "0.875rem (14px)",
    weight: "500",
    tracking: "0em",
    sample: "Services    Work    Studio    Process    Contact",
  },
  {
    label: "Button Text",
    className: "gv-button-text",
    font: "Inter",
    size: "0.9375rem (15px)",
    weight: "500",
    tracking: "-0.005em",
    sample: "Start a Project",
  },
];

export const spacingScale: readonly SpacingToken[] = [
  { name: "space-1", token: "--space-1", value: "0.25rem", pixels: 4 },
  { name: "space-2", token: "--space-2", value: "0.5rem", pixels: 8 },
  { name: "space-3", token: "--space-3", value: "0.75rem", pixels: 12 },
  { name: "space-4", token: "--space-4", value: "1rem", pixels: 16 },
  { name: "space-6", token: "--space-6", value: "1.5rem", pixels: 24 },
  { name: "space-8", token: "--space-8", value: "2rem", pixels: 32 },
  { name: "space-12", token: "--space-12", value: "3rem", pixels: 48 },
  { name: "space-16", token: "--space-16", value: "4rem", pixels: 64 },
  { name: "space-20", token: "--space-20", value: "5rem", pixels: 80 },
  { name: "space-24", token: "--space-24", value: "6rem", pixels: 96 },
];
