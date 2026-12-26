import type {
  BrandPrinciple,
  PortfolioCategory,
  PortfolioProject,
  ProjectItem,
} from "@/types/content";

/**
 * Homepage portfolio showcase data (preserved for Phase 04 PortfolioSection).
 * Marked `isPlaceholder: true` until verified client assets are supplied.
 */
export const featuredProjects: readonly ProjectItem[] = [
  {
    id: "concept-slot-01",
    number: "01",
    title: "Featured Digital Product Slot",
    category: "Web & Product Engineering",
    summary:
      "Reserved showcase slot for a flagship web platform or interactive digital experience once verified case study assets are supplied.",
    technologies: ["Next.js", "TypeScript", "UI/UX Design"],
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "concept-slot-02",
    number: "02",
    title: "Application & Automation Slot",
    category: "Software & AI Solutions",
    summary:
      "Reserved showcase slot for a custom software product, mobile application, or intelligent workflow solution.",
    technologies: ["React", "Python", "AI & Automation"],
    isPlaceholder: true,
  },
  {
    id: "concept-slot-03",
    number: "03",
    title: "Brand & Experience Slot",
    category: "Branding & Design Systems",
    summary:
      "Reserved showcase slot for a visual identity system, creative campaign, or design-led digital launch.",
    technologies: ["Figma", "Design Systems", "Branding"],
    isPlaceholder: true,
  },
];

export const portfolioCategories: readonly PortfolioCategory[] = [
  "All",
  "Web Development",
  "Mobile Applications",
  "UI/UX Design",
  "Branding",
  "Software Solutions",
  "AI & Automation",
];

/**
 * Full portfolio entries for `/work` and `/work/[slug]`.
 *
 * No verified client screenshots, live URLs, or project archives are present
 * in this repository yet. All entries below are explicitly classified as
 * `Concept Project` so the complete filtering, showcase, and detail page
 * architecture works honestly without fabricating client work, metrics,
 * testimonials, years, or external URLs.
 *
 * Replace entries with verified projects, `/images/...` thumbnails, `year`,
 * and `liveUrl` once approved project assets are supplied.
 */
export const portfolioProjects: readonly PortfolioProject[] = [
  {
    id: "concept-web-platform",
    slug: "editorial-web-platform-concept",
    number: "01",
    title: "Editorial Web Platform",
    category: "Web Development",
    projectType: "Concept Study",
    status: "Concept Project",
    featured: true,
    shortDescription:
      "A concept architecture for a fast, design-led corporate web platform pairing editorial typography with modular App Router sections.",
    overview:
      "This concept demonstrates how GOKIVERSE structures scalable multi-page websites — balancing expressive typography, accessible navigation, dark/light theming, and clean component architecture ready for real client content.",
    problem:
      "Many business websites rely on rigid templates that look indistinguishable, load heavy scripts upfront, and fail to maintain consistent visual hierarchy across devices.",
    solution:
      "A server-first Next.js architecture powered by centralized CSS design tokens, fluid responsive typography, progressive motion layers, and clear content separation.",
    features: [
      "Semantic App Router multi-page structure",
      "Dual light and dark theme token architecture",
      "Progressive motion and reduced-motion fallbacks",
      "SEO-ready metadata and responsive image containers",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP"],
  },
  {
    id: "concept-design-system",
    slug: "multi-theme-design-system-concept",
    number: "02",
    title: "Multi-Theme Design System",
    category: "UI/UX Design",
    projectType: "Concept Study",
    status: "Concept Project",
    shortDescription:
      "A tokenized UI foundation built around WCAG contrast discipline, fluid type scales, and reusable accessible interface primitives.",
    overview:
      "Explores a maintainable design system bridging Figma decisions and production CSS variables — ensuring buttons, cards, typography, and spacing stay cohesive across light and dark interfaces.",
    problem:
      "Growing digital products often accumulate inconsistent spacing, duplicated color hex values, and low-contrast states that slow down engineering and weaken brand identity.",
    solution:
      "Centralized semantic tokens paired with strictly typed UI primitives, documented contrast ratios, and clear keyboard focus indicators.",
    features: [
      "Fluid clamp() editorial typography hierarchy",
      "WCAG AA/AAA verified semantic color roles",
      "Reusable Button, Card, Container, and Section primitives",
      "Zero-flash light, dark, and system theme support",
    ],
    technologies: ["Figma", "CSS Variables", "TypeScript", "Accessibility"],
  },
  {
    id: "concept-workflow-software",
    slug: "operations-dashboard-concept",
    number: "03",
    title: "Modular Operations Platform",
    category: "Software Solutions",
    projectType: "Concept Study",
    status: "Concept Project",
    shortDescription:
      "A concept blueprint for custom business software uniting structured data views, clean API contracts, and role-ready navigation.",
    overview:
      "Demonstrates the structural approach to bespoke internal tools — prioritizing clarity, dependable architecture, and friction-free workflows over visual clutter.",
    problem:
      "Teams frequently manage operational tasks across disconnected spreadsheets and generic tools that do not reflect their actual processes.",
    solution:
      "A modular web application layout with predictable navigation patterns, typed API integration layers, and maintainable component boundaries.",
    features: [
      "Typed domain models and modular data layers",
      "Structured filtering and clear empty states",
      "Keyboard-friendly interactive workflows",
      "Scalable frontend-to-API integration pattern",
    ],
    technologies: ["React", "Node.js", "Python", "REST APIs", "TypeScript"],
  },
  {
    id: "concept-ai-automation",
    slug: "intelligent-workflow-assistant-concept",
    number: "04",
    title: "Intelligent Workflow Assistant",
    category: "AI & Automation",
    projectType: "Concept Study",
    status: "Concept Project",
    shortDescription:
      "A concept framework for applying AI-assisted routing and workflow automation to simplify repetitive operational processes.",
    overview:
      "Outlines a grounded, human-in-the-loop automation experience designed to reduce manual triage while keeping decisions transparent and auditable.",
    problem:
      "High-volume inquiries and routine document tasks consume valuable team time when handled manually without structured automation.",
    solution:
      "A clean, guided workflow interface pairing structured input validation with configurable AI integration points and clear fallback paths.",
    features: [
      "Structured inquiry and workflow intake pattern",
      "Transparent step-by-step automation states",
      "Extensible API layer for AI integrations",
      "Clear fallback handling and accessible controls",
    ],
    technologies: ["Python", "AI Integrations", "Workflow Automation", "Next.js"],
  },
  {
    id: "concept-brand-identity",
    slug: "digital-brand-identity-concept",
    number: "05",
    title: "Digital-First Brand Identity",
    category: "Branding",
    projectType: "Concept Study",
    status: "Concept Project",
    shortDescription:
      "A concept visual identity system translating geometric precision, restrained color, and editorial typography across digital touchpoints.",
    overview:
      "Illustrates how brand strategy translates directly into interactive web presence — from monogram proportions and palette discipline to motion personality.",
    problem:
      "Static brand guidelines often break down when adapted to responsive screens, dark mode interfaces, and interactive digital products.",
    solution:
      "A digital-native visual direction engineered from the start for screens, light/dark adaptability, and restrained motion choreography.",
    features: [
      "Balanced display, body, and technical font pairing",
      "Disciplined primary and semantic accent palette",
      "Adaptable architectural grid and framing language",
      "Consistent tone across web and product surfaces",
    ],
    technologies: ["Brand Identity", "Typography", "Figma", "Creative Direction"],
  },
];

export const creativeCapabilities: readonly BrandPrinciple[] = [
  {
    number: "01",
    title: "Strategy",
    description: "Understanding the problem and identifying the right direction.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Creating meaningful user experiences and strong visual identities.",
  },
  {
    number: "03",
    title: "Development",
    description: "Building scalable and reliable digital solutions.",
  },
  {
    number: "04",
    title: "Innovation",
    description:
      "Exploring new technologies and improving digital experiences.",
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: PortfolioProject | null;
  next: PortfolioProject | null;
} {
  const index = portfolioProjects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }

  const previous = index > 0 ? portfolioProjects[index - 1] : null;
  const next =
    index < portfolioProjects.length - 1 ? portfolioProjects[index + 1] : null;

  return { previous, next };
}
