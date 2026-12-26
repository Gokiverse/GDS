import type { BrandPrinciple } from "@/types/content";

export const whyChooseUs: readonly BrandPrinciple[] = [
  {
    number: "01",
    title: "Purpose-driven development",
    description:
      "Every decision ties back to real user needs and clear project goals.",
  },
  {
    number: "02",
    title: "Design and engineering together",
    description:
      "Visual direction and clean architecture evolve side by side from day one.",
  },
  {
    number: "03",
    title: "Solutions built around real requirements",
    description:
      "Thoughtfully scoped systems tailored to your workflow instead of rigid templates.",
  },
  {
    number: "04",
    title: "User-focused experiences",
    description:
      "Clear navigation, accessible interfaces, and smooth cross-device usability.",
  },
  {
    number: "05",
    title: "Performance-conscious development",
    description:
      "Optimized assets, lean client bundles, and careful motion choreography.",
  },
  {
    number: "06",
    title: "Scalable technical foundations",
    description:
      "Maintainable TypeScript architecture ready to grow as your product expands.",
  },
  {
    number: "07",
    title: "Clear communication",
    description:
      "Transparent planning, honest timelines, and open collaboration throughout.",
  },
  {
    number: "08",
    title: "Continuous improvement",
    description:
      "Iterative testing and refinement to keep digital products sharp and reliable.",
  },
];

export const whatWeValue: readonly BrandPrinciple[] = [
  {
    number: "01",
    title: "Clarity Over Noise",
    description:
      "We favor clear communication, structured interfaces, and purposeful storytelling over unnecessary visual clutter.",
  },
  {
    number: "02",
    title: "Craftsmanship in Every Layer",
    description:
      "From typography rhythm and color contrast to API validation and responsive breakpoints, details matter.",
  },
  {
    number: "03",
    title: "Honest Partnership",
    description:
      "We share verified facts, realistic scopes, and practical recommendations — never inflated claims.",
  },
];

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export const faqItems: readonly FaqItem[] = [
  {
    id: "services",
    question: "What services does GOKIVERSE provide?",
    answer:
      "We offer Web Development, Mobile App Development, Digital Marketing, UI/UX Design, Software Development, AI & Automation, Cloud & IT Solutions, and Branding & Creative Design.",
  },
  {
    id: "project-begin",
    question: "How does a project begin?",
    answer:
      "Every project starts with a discovery discussion to understand your goals, audience, challenges, and requirements. From there, we outline a clear scope, roadmap, and technical direction before design and development begin.",
  },
  {
    id: "custom-website",
    question: "Can I request a custom website?",
    answer:
      "Yes. We build custom, responsive websites and web applications tailored to your brand identity, content structure, accessibility goals, and performance requirements.",
  },
  {
    id: "mobile-apps",
    question: "Do you develop mobile applications?",
    answer:
      "Yes. We design and develop Android, iOS, and cross-platform mobile applications focused on intuitive user experience and reliable performance.",
  },
  {
    id: "ai-solutions",
    question: "Can you build AI-powered solutions?",
    answer:
      "We build practical AI integrations, intelligent chatbots, data-driven tools, and workflow automations designed to simplify real operational tasks.",
  },
  {
    id: "project-timeline",
    question: "How long does a project take?",
    answer:
      "Timelines depend on project scope, design complexity, integrations, and content readiness. We share a realistic schedule after reviewing your requirements rather than promising fixed generic delivery times.",
  },
  {
    id: "maintenance-support",
    question: "Do you provide maintenance and support?",
    answer:
      "Post-launch improvements, maintenance, and ongoing support can be arranged as part of an agreed project plan or separate support scope.",
  },
  {
    id: "quotation",
    question: "How can I request a project quotation?",
    answer:
      "Submit your project details, service interest, and approximate budget through the Contact page enquiry form. Once reviewed, we will follow up through your preferred contact method.",
  },
];

export const insightCategories: readonly string[] = [
  "Web Development",
  "AI & Technology",
  "UI/UX Design",
  "Business & Digital Growth",
  "Software Engineering",
];

export interface InsightArticle {
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly summary: string;
  readonly publishedAt: string;
}

/** Keep empty until real articles are written and approved. */
export const publishedInsights: readonly InsightArticle[] = [];
