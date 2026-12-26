import type { ProcessStep } from "@/types/content";

export const processSteps: readonly ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Research",
    description:
      "Understand business goals, requirements, target users, and challenges.",
  },
  {
    number: "02",
    title: "Strategy & Planning",
    description:
      "Define scope, technical direction, deliverables, and project roadmap.",
  },
  {
    number: "03",
    title: "UI/UX & Prototyping",
    description: "Create visual direction, wireframes, and user experience.",
  },
  {
    number: "04",
    title: "Development & Engineering",
    description: "Build the solution with clean, maintainable code.",
  },
  {
    number: "05",
    title: "Testing & Quality Assurance",
    description:
      "Test functionality, accessibility, responsiveness, and performance.",
  },
  {
    number: "06",
    title: "Deployment & Launch",
    description: "Prepare and deploy the final production-ready solution.",
  },
  {
    number: "07",
    title: "Maintenance & Support",
    description:
      "Provide improvements, maintenance, and ongoing support as agreed.",
  },
];
