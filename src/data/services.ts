import type {
  BrandPrinciple,
  ProcessStep,
  ServiceItem,
  TechnologyCategory,
} from "@/types/content";

export const services: readonly ServiceItem[] = [
  {
    number: "01",
    slug: "web-development",
    title: "Web Development",
    description:
      "Modern, responsive and scalable websites built for performance and growth.",
    pageDescription:
      "We design and develop modern, responsive, and scalable websites that create meaningful digital experiences.",
    capabilities: [
      "Business Websites",
      "E-commerce Websites",
      "Custom Web Applications",
      "Website Optimization",
    ],
    engagementNote:
      "Built with clean architecture, responsive layouts, accessibility fundamentals, and SEO-ready markup tailored to your objectives.",
    icon: "globe",
    href: "/services#web-development",
  },
  {
    number: "02",
    slug: "mobile-app-development",
    title: "Mobile App Development",
    description:
      "Intuitive mobile applications designed to deliver meaningful user experiences.",
    pageDescription:
      "We build intuitive and reliable mobile applications that connect businesses with their customers.",
    capabilities: [
      "Android Applications",
      "iOS Applications",
      "Cross-platform Development",
      "Mobile UI/UX",
    ],
    engagementNote:
      "From interface flows to production builds, focused on usability, steady performance, and maintainable application structure.",
    icon: "smartphone",
    href: "/services#mobile-app-development",
  },
  {
    number: "03",
    slug: "digital-marketing",
    title: "Digital Marketing",
    description:
      "Strategic digital campaigns that strengthen brand visibility and business growth.",
    pageDescription:
      "We help businesses build visibility, reach the right audience, and grow through strategic digital marketing.",
    capabilities: [
      "Search Engine Optimization",
      "Social Media Marketing",
      "Content Strategy",
      "Digital Advertising",
    ],
    engagementNote:
      "Planned around clear audience positioning, consistent brand messaging, and practical channel alignment.",
    icon: "trending-up",
    href: "/services#digital-marketing",
  },
  {
    number: "04",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "Thoughtful interfaces and user experiences that combine usability and visual excellence.",
    pageDescription:
      "We create thoughtful user interfaces and seamless experiences that make digital products easy to use.",
    capabilities: [
      "User Research",
      "Wireframing",
      "Interface Design",
      "Interactive Prototyping",
    ],
    engagementNote:
      "Grounded in visual hierarchy, reusable design systems, and clear interactive flows that transition smoothly into development.",
    icon: "layers",
    href: "/services#ui-ux-design",
  },
  {
    number: "05",
    slug: "software-development",
    title: "Software Development",
    description:
      "Custom software solutions built around real business requirements.",
    pageDescription:
      "We develop custom software solutions designed around real business requirements and operational needs.",
    capabilities: [
      "Custom Software",
      "Business Applications",
      "API Development",
      "System Integration",
    ],
    engagementNote:
      "Engineered for clarity, reliability, and long-term adaptability across internal tools and customer-facing products.",
    icon: "code",
    href: "/services#software-development",
  },
  {
    number: "06",
    slug: "ai-automation",
    title: "AI & Automation",
    description:
      "Intelligent automation and AI-powered solutions that simplify complex workflows.",
    pageDescription:
      "We leverage intelligent technologies and automation to simplify workflows and unlock new possibilities.",
    capabilities: [
      "AI-powered Applications",
      "Workflow Automation",
      "Intelligent Chatbots",
      "Data-driven Solutions",
    ],
    engagementNote:
      "Practical integration focused on reducing repetitive manual work and supporting real operational decisions.",
    icon: "cpu",
    href: "/services#ai-automation",
  },
  {
    number: "07",
    slug: "cloud-it-solutions",
    title: "Cloud & IT Solutions",
    description:
      "Reliable cloud infrastructure and technology solutions for modern businesses.",
    pageDescription:
      "We help businesses build reliable digital infrastructure through modern cloud and IT solutions.",
    capabilities: [
      "Cloud Deployment",
      "Cloud Integration",
      "IT Infrastructure",
      "Technical Support",
    ],
    engagementNote:
      "Structured for predictable deployment workflows, maintainability, and dependable day-to-day operation.",
    icon: "cloud",
    href: "/services#cloud-it-solutions",
  },
  {
    number: "08",
    slug: "branding-creative-design",
    title: "Branding & Creative Design",
    description:
      "Distinctive brand identities and creative visuals that make businesses memorable.",
    pageDescription:
      "We build distinctive brand identities and compelling visual experiences that help businesses stand out.",
    capabilities: [
      "Brand Identity",
      "Logo Design",
      "Graphic Design",
      "Creative Campaigns",
    ],
    engagementNote:
      "Cohesive visual systems covering typography, color direction, brand marks, and campaign assets across digital touchpoints.",
    icon: "palette",
    href: "/services#branding-creative-design",
  },
];

export const impactPillars: readonly BrandPrinciple[] = [
  {
    number: "01",
    title: "Think Creatively",
    description:
      "We explore ideas from different perspectives and turn creative thinking into meaningful solutions.",
  },
  {
    number: "02",
    title: "Build Intelligently",
    description:
      "We combine the right technologies, thoughtful design, and reliable development practices.",
  },
  {
    number: "03",
    title: "Move Forward",
    description:
      "We create scalable digital experiences that help businesses evolve and grow.",
  },
];

export const servicesTechnologyCategories: readonly TechnologyCategory[] = [
  {
    number: "01",
    name: "Frontend Development",
    description:
      "Responsive interfaces built for clarity, accessibility, and fast rendering.",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    number: "02",
    name: "Backend Development",
    description:
      "Structured APIs and server logic designed around real business workflows.",
    items: ["Node.js", "Python", "REST APIs", "System Integration"],
  },
  {
    number: "03",
    name: "Mobile Development",
    description:
      "Consistent cross-platform and native-minded mobile product experiences.",
    items: ["Android", "iOS", "Cross-platform Apps", "Mobile UI/UX"],
  },
  {
    number: "04",
    name: "Database & Cloud",
    description:
      "Dependable storage, deployment pipelines, and cloud hosting foundations.",
    items: ["SQL & NoSQL Databases", "Cloud Platforms", "Deployment & Hosting", "CI/CD Basics"],
  },
  {
    number: "05",
    name: "AI & Data",
    description:
      "Focused intelligent integrations and automated workflow tooling.",
    items: ["Machine Learning", "AI Integrations", "Workflow Automation", "Intelligent Chatbots"],
  },
  {
    number: "06",
    name: "Design & Creative Tools",
    description:
      "Visual systems, prototyping, and motion-ready creative direction.",
    items: ["Figma", "UI/UX Systems", "Interactive Prototyping", "Brand Design"],
  },
];

export const servicesProcessSteps: readonly ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "Understand goals, requirements, audience, and challenges.",
  },
  {
    number: "02",
    title: "Design",
    description: "Create the structure, user experience, and visual direction.",
  },
  {
    number: "03",
    title: "Develop",
    description: "Transform approved designs into functional digital solutions.",
  },
  {
    number: "04",
    title: "Deliver",
    description: "Test, optimize, launch, and support the final experience.",
  },
];
