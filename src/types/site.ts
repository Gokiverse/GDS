export interface SiteConfig {
  readonly name: string;
  readonly tagline: string;
  readonly description: string;
  readonly language: string;
  readonly locale: string;
  readonly url: string;
  readonly keywords: readonly string[];
}
