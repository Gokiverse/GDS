export type ServiceIconKey =
  | "globe"
  | "smartphone"
  | "trending-up"
  | "layers"
  | "code"
  | "cpu"
  | "cloud"
  | "palette";

export interface ServiceItem {
  readonly number: string;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly pageDescription: string;
  readonly capabilities: readonly string[];
  readonly engagementNote: string;
  readonly icon: ServiceIconKey;
  readonly href: string;
}

export interface BrandPrinciple {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface ProjectItem {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly category: string;
  readonly summary: string;
  readonly technologies: readonly string[];
  readonly href?: string;
  readonly imageSrc?: string;
  readonly imageAlt?: string;
  readonly featured?: boolean;
  readonly isPlaceholder: boolean;
}

export interface TechnologyCategory {
  readonly number: string;
  readonly name: string;
  readonly description: string;
  readonly items: readonly string[];
}

export interface ProcessStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export type PortfolioCategory =
  | "All"
  | "Web Development"
  | "Mobile Applications"
  | "UI/UX Design"
  | "Branding"
  | "Software Solutions"
  | "AI & Automation";

export type ProjectCategory = Exclude<PortfolioCategory, "All">;

export type ProjectStatus =
  | "Live Project"
  | "Completed Project"
  | "In Progress"
  | "Concept Project";

export interface ProjectGalleryImage {
  readonly src: string;
  readonly alt: string;
  readonly caption?: string;
}

export interface PortfolioProject {
  readonly id: string;
  readonly slug: string;
  readonly number: string;
  readonly title: string;
  readonly category: ProjectCategory;
  readonly shortDescription: string;
  readonly overview: string;
  readonly thumbnail?: string;
  readonly thumbnailAlt?: string;
  readonly gallery?: readonly ProjectGalleryImage[];
  readonly technologies: readonly string[];
  readonly projectType: string;
  readonly year?: string;
  readonly liveUrl?: string;
  readonly featured?: boolean;
  readonly status: ProjectStatus;
  readonly problem?: string;
  readonly solution?: string;
  readonly features?: readonly string[];
}
