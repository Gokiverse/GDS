export const HERO_EASE = "power3.out";

export const HERO_TIMINGS = {
  eyebrowDelay: 0.02,
  eyebrowDuration: 0.55,
  headingDelay: 0.08,
  headingDuration: 0.72,
  headingStagger: 0.1,
  copyDelay: 0.28,
  copyDuration: 0.6,
  ctaDelay: 0.38,
  ctaDuration: 0.55,
  stageDelay: 0.14,
  stageDuration: 0.9,
} as const;

export const HERO_PARALLAX = {
  maxRotationX: 0.22,
  maxRotationY: 0.3,
  damping: 4.5,
} as const;

export const HERO_PARTICLE_COUNTS = {
  desktop: 132,
  tablet: 68,
  mobile: 42,
} as const;

export const HERO_CAMERA = {
  desktop: { position: [0, 0.1, 6.2] as const, fov: 38 },
  tablet: { position: [0, 0.1, 6.7] as const, fov: 40 },
  mobile: { position: [0, 0.05, 7.2] as const, fov: 42 },
} as const;

export interface Hero3DPalette {
  readonly shell: string;
  readonly shellMetalness: number;
  readonly shellRoughness: number;
  readonly accent: string;
  readonly accentEmissive: string;
  readonly accentEmissiveIntensity: number;
  readonly glass: string;
  readonly glassOpacity: number;
  readonly ringPrimary: string;
  readonly ringSecondary: string;
  readonly edge: string;
  readonly edgeOpacity: number;
  readonly particle: string;
  readonly particleOpacity: number;
  readonly ambientIntensity: number;
  readonly keyLightColor: string;
  readonly keyLightIntensity: number;
  readonly rimLightColor: string;
  readonly rimLightIntensity: number;
  readonly fillLightColor: string;
  readonly fillLightIntensity: number;
  readonly envIntensity: number;
}

export const HERO_3D_PALETTES: Record<"dark" | "light", Hero3DPalette> = {
  dark: {
    shell: "#0a1f44",
    shellMetalness: 0.86,
    shellRoughness: 0.22,
    accent: "#245bdb",
    accentEmissive: "#397bff",
    accentEmissiveIntensity: 0.58,
    glass: "#16346e",
    glassOpacity: 0.44,
    ringPrimary: "#397bff",
    ringSecondary: "#245bdb",
    edge: "#5b94ff",
    edgeOpacity: 0.55,
    particle: "#5b94ff",
    particleOpacity: 0.72,
    ambientIntensity: 0.55,
    keyLightColor: "#eef4ff",
    keyLightIntensity: 2.35,
    rimLightColor: "#397bff",
    rimLightIntensity: 2.6,
    fillLightColor: "#245bdb",
    fillLightIntensity: 1.45,
    envIntensity: 0.92,
  },
  light: {
    shell: "#e6ecf7",
    shellMetalness: 0.28,
    shellRoughness: 0.26,
    accent: "#245bdb",
    accentEmissive: "#245bdb",
    accentEmissiveIntensity: 0.14,
    glass: "#c8daf9",
    glassOpacity: 0.52,
    ringPrimary: "#245bdb",
    ringSecondary: "#397bff",
    edge: "#245bdb",
    edgeOpacity: 0.45,
    particle: "#245bdb",
    particleOpacity: 0.5,
    ambientIntensity: 1.05,
    keyLightColor: "#ffffff",
    keyLightIntensity: 2.1,
    rimLightColor: "#397bff",
    rimLightIntensity: 1.7,
    fillLightColor: "#a7c4fa",
    fillLightIntensity: 1.15,
    envIntensity: 0.85,
  },
};

/* ---------------------------------------------------------------------------
 * Phase 06 — Website-Wide Scroll Motion Language
 * ------------------------------------------------------------------------ */

export const SCROLL_EASE = "power3.out";
export const MASK_EASE = "power3.inOut";

export const SCROLL_REVEAL = {
  start: "top 86%",
  duration: 0.72,
  distance: {
    desktop: 28,
    tablet: 20,
    mobile: 14,
  },
  stagger: {
    desktop: 0.08,
    tablet: 0.06,
    mobile: 0.04,
  },
} as const;

export const IMAGE_REVEAL = {
  start: "top 88%",
  duration: 0.88,
  scaleFrom: 1.05,
} as const;

export const PARALLAX_AMOUNTS = {
  desktop: 22,
  tablet: 12,
  mobile: 0,
} as const;

export const LENIS_CONFIG = {
  lerp: 0.095,
  smoothWheel: true,
  syncTouch: false,
  anchors: true,
} as const;
