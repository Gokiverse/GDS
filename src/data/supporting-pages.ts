import type { BrandPrinciple } from "@/types/content";

/* ---------------------------------------------------------------------------
 * About Page Data
 * ------------------------------------------------------------------------ */

export const aboutVisionMission = {
  vision: {
    label: "Vision",
    statement:
      "To shape a future where ideas become meaningful digital experiences through creativity and technology.",
  },
  mission: {
    label: "Mission",
    statement:
      "To build thoughtful, reliable, and innovative digital solutions that help businesses solve real problems and move forward.",
  },
} as const;

export const coreValues: readonly BrandPrinciple[] = [
  {
    number: "01",
    title: "Creativity",
    description:
      "Explore new perspectives and turn ambitious ideas into meaningful experiences.",
  },
  {
    number: "02",
    title: "Innovation",
    description:
      "Use technology thoughtfully to discover better ways to solve problems.",
  },
  {
    number: "03",
    title: "Quality",
    description:
      "Focus on detail, performance, reliability, and continuous improvement.",
  },
  {
    number: "04",
    title: "Collaboration",
    description:
      "Work closely with people to understand their needs and build the right solutions.",
  },
];

/* ---------------------------------------------------------------------------
 * Process Page Data
 * ------------------------------------------------------------------------ */

export interface DetailedProcessStage {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly activities: readonly string[];
  readonly deliverable: string;
}

export const detailedProcessStages: readonly DetailedProcessStage[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "We start by understanding your goals, audience, requirements, and challenges.",
    activities: [
      "Initial Discussion",
      "Requirement Gathering",
      "Project Research",
      "Goal Definition",
    ],
    deliverable: "A clear project direction and requirement outline.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We transform the project direction into a thoughtful structure and engaging user experience.",
    activities: [
      "Information Architecture",
      "Wireframing",
      "UI/UX Design",
      "Design Review",
    ],
    deliverable: "An approved design direction and interface plan.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We bring the approved experience to life using appropriate technologies and reliable development practices.",
    activities: [
      "Frontend Development",
      "Backend Development",
      "Feature Implementation",
      "Integration and Testing",
    ],
    deliverable: "A functional digital product ready for validation.",
  },
  {
    number: "04",
    title: "Deliver",
    description: "We test, optimize, and prepare the solution for launch.",
    activities: [
      "Quality Assurance",
      "Performance Optimization",
      "Final Review",
      "Deployment Preparation",
    ],
    deliverable: "A tested and launch-ready solution.",
  },
];

export const workingPrinciples: readonly BrandPrinciple[] = [
  {
    number: "01",
    title: "Clarity",
    description: "Understand the problem before building.",
  },
  {
    number: "02",
    title: "Collaboration",
    description: "Keep communication open throughout the project.",
  },
  {
    number: "03",
    title: "Quality",
    description: "Focus on reliable and thoughtful execution.",
  },
  {
    number: "04",
    title: "Improvement",
    description: "Refine the experience through feedback and testing.",
  },
];

/* ---------------------------------------------------------------------------
 * Careers Page Data
 * ------------------------------------------------------------------------ */

export const whyGokiverse: readonly BrandPrinciple[] = [
  {
    number: "01",
    title: "Learn Continuously",
    description: "Explore new tools, technologies, and creative approaches.",
  },
  {
    number: "02",
    title: "Build Real Solutions",
    description:
      "Work on meaningful digital experiences and practical projects.",
  },
  {
    number: "03",
    title: "Think Creatively",
    description: "Bring fresh perspectives and explore new possibilities.",
  },
  {
    number: "04",
    title: "Grow Together",
    description:
      "Contribute ideas, collaborate, and improve through shared learning.",
  },
];

export interface JobOpening {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly location: string;
  readonly type: string;
  readonly summary: string;
}

/**
 * Keep empty until real, verified openings are ready to publish.
 * Never add fabricated vacancies, salaries, or deadlines.
 */
export const activeJobOpenings: readonly JobOpening[] = [];

export const potentialRoleCategories: readonly string[] = [
  "Frontend Development",
  "Backend Development",
  "Full-Stack Development",
  "UI/UX Design",
  "Digital Marketing",
  "AI & Automation",
];

export const candidateQualities: readonly string[] = [
  "Passion for technology.",
  "Problem-solving mindset.",
  "Creativity and curiosity.",
  "Willingness to learn.",
  "Strong communication.",
  "Attention to detail.",
];

/* ---------------------------------------------------------------------------
 * Contact Page Data & Verified Details Configuration
 * ------------------------------------------------------------------------ */

export interface VerifiedContactInfo {
  readonly email: string | null;
  readonly phone: string | null;
  readonly whatsappUrl: string | null;
  readonly website: string | null;
  readonly location: string | null;
}

/**
 * Populate strictly with verified official company contact details.
 * Fields left `null` are never invented or displayed as fake live links.
 */
export const verifiedContactInfo: VerifiedContactInfo = {
  email: "gokiverse20@gmail.com",
  phone: "+91 9488502174",
  whatsappUrl:
    "https://wa.me/919488502174?text=Hi%20GOKIVERSE%20Digital%20Solutions%2C%20I%27d%20like%20to%20discuss%20a%20project.",
  website: "https://gokiversedigitalsolution.com",
  location: "Chennai, Tamil Nadu, India",
};

export const contactServiceOptions: readonly string[] = [
  "Web Development",
  "Mobile App Development",
  "Digital Marketing",
  "UI/UX Design",
  "Software Development",
  "AI & Automation",
  "Cloud & IT Solutions",
  "Branding & Creative Design",
  "Other",
];

export const contactBudgetOptions: readonly string[] = [
  "Not Decided",
  "Under ₹10,000",
  "₹10,000–₹25,000",
  "₹25,000–₹50,000",
  "₹50,000–₹1,00,000",
  "Above ₹1,00,000",
];

export const preferredContactMethods: readonly string[] = [
  "Email",
  "Phone",
  "WhatsApp",
];
