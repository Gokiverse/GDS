import type { TechnologyCategory } from "@/types/content";

export const technologyCategories: readonly TechnologyCategory[] = [
  {
    number: "01",
    name: "Frontend Development",
    description:
      "Accessible, responsive interfaces engineered for clarity and speed.",
    items: ["React", "Next.js", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    number: "02",
    name: "Backend Development",
    description:
      "Structured server architecture, APIs, and dependable data systems.",
    items: ["Python", "Node.js", "REST & APIs", "Databases"],
  },
  {
    number: "03",
    name: "Design & Experience",
    description:
      "Cohesive visual language and interaction systems built to scale.",
    items: ["UI/UX Design", "Figma", "Creative Design Systems"],
  },
  {
    number: "04",
    name: "AI & Automation",
    description:
      "Practical intelligent tools designed to simplify complex operations.",
    items: ["Machine Learning", "AI Integrations", "Workflow Automation"],
  },
  {
    number: "05",
    name: "Cloud & Infrastructure",
    description:
      "Resilient deployment pipelines, hosting, and scalable foundations.",
    items: ["Cloud Platforms", "Deployment", "Hosting", "Infrastructure"],
  },
];
