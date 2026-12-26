import type { TechnologyCategory } from "@/types/content";

export const technologyCategories: readonly TechnologyCategory[] = [
  {
    number: "01",
    name: "Frontend",
    description:
      "Accessible, responsive interfaces engineered for speed and clarity.",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React"],
  },
  {
    number: "02",
    name: "Backend",
    description:
      "Maintainable server logic, structured APIs, and dependable services.",
    items: ["Python", "Java", "Node.js"],
  },
  {
    number: "03",
    name: "Database",
    description:
      "Reliable relational and document storage modeled for real workloads.",
    items: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    number: "04",
    name: "AI & Data",
    description:
      "Practical intelligent systems and automation that simplify operations.",
    items: [
      "Machine Learning",
      "Data Science",
      "Artificial Intelligence",
      "Automation",
    ],
  },
  {
    number: "05",
    name: "Cloud & Deployment",
    description:
      "Clean version control, automated deployments, and scalable hosting.",
    items: ["Git", "GitHub", "Vercel", "Netlify", "Cloud Technologies"],
  },
];
