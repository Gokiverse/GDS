export interface ServiceFaq {
  readonly question: string;
  readonly answer: string;
}

export interface ServiceDetail {
  readonly slug: string;
  readonly number: string;
  readonly title: string;
  readonly tagline: string;
  readonly introduction: string;
  readonly problems: readonly string[];
  readonly solutions: readonly string[];
  readonly capabilities: readonly string[];
  readonly technologies: readonly string[];
  readonly benefits: readonly string[];
  readonly faqs: readonly ServiceFaq[];
  readonly contactQuery: string;
}

export const serviceDetails: readonly ServiceDetail[] = [
  {
    slug: "software-development",
    number: "01",
    title: "Software Development",
    tagline: "Custom software systems built around how your business actually operates.",
    introduction:
      "We design and engineer maintainable custom software applications, internal platforms, and APIs that solve real operational bottlenecks rather than forcing teams into rigid off-the-shelf tools.",
    problems: [
      "Disconnected spreadsheets and manual handoffs slowing daily workflows.",
      "Off-the-shelf tools that lack the rules, reporting, or integrations your team needs.",
      "Legacy systems that are difficult to update, secure, or scale reliably.",
    ],
    solutions: [
      "Tailored business applications architected around your exact process and roles.",
      "Clean REST API development and structured integration across existing tools.",
      "Modular TypeScript, Node.js, Python, and Java foundations built for long-term maintainability.",
    ],
    capabilities: [
      "Custom Software",
      "Business Applications",
      "API Development",
      "System Integration",
    ],
    technologies: ["TypeScript", "Node.js", "Python", "Java", "PostgreSQL", "MySQL", "MongoDB"],
    benefits: [
      "Reduced manual repetition across operational workflows.",
      "Clear ownership of data structures and business logic.",
      "Scalable architecture ready for new features over time.",
    ],
    faqs: [
      {
        question: "Do you build custom software from scratch or extend existing systems?",
        answer:
          "We can do either depending on your requirements — building new modular systems or integrating and improving existing software foundations.",
      },
      {
        question: "How do you scope custom software projects?",
        answer:
          "We begin with discovery to map workflows, priorities, and integrations, then agree on a realistic phased roadmap before development starts.",
      },
    ],
    contactQuery: "software-development",
  },
  {
    slug: "web-development",
    number: "02",
    title: "Web Development",
    tagline: "Modern, fast, and responsive websites engineered to convert and scale.",
    introduction:
      "We craft high-performing business websites, e-commerce experiences, and custom web applications combining strong visual identity with clean Next.js and React engineering.",
    problems: [
      "Outdated or slow websites that fail to build credibility or convert visitors.",
      "Poor mobile responsiveness causing high bounce rates on phones and tablets.",
      "Inflexible templates that are hard to update or optimize for search engines.",
    ],
    solutions: [
      "Custom responsive interfaces built with semantic HTML, accessible contrast, and modern typography.",
      "Performance-conscious Next.js and React builds with WebP/AVIF image optimization and SEO metadata.",
      "Clear conversion pathways linking service education directly to enquiries and WhatsApp.",
    ],
    capabilities: [
      "Business Websites",
      "E-commerce Websites",
      "Custom Web Applications",
      "Website Optimization",
    ],
    technologies: ["Next.js", "React", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Vercel"],
    benefits: [
      "Crisp experience across mobile, tablet, laptop, and widescreen monitors.",
      "Search-friendly structure with clean canonical URLs, sitemaps, and schema markup.",
      "Maintainable codebase prepared for ongoing content and feature growth.",
    ],
    faqs: [
      {
        question: "Will my website be mobile-friendly and SEO-ready?",
        answer:
          "Yes. Every website is built responsive-first with semantic headings, metadata, Open Graph cards, canonical tags, sitemap, and robots configuration.",
      },
      {
        question: "Can you redesign an existing website?",
        answer:
          "Yes. We audit the current site to preserve working SEO and functionality while upgrading visual identity, structure, speed, and conversion flows.",
      },
    ],
    contactQuery: "web-development",
  },
  {
    slug: "mobile-app-development",
    number: "03",
    title: "Mobile App Development",
    tagline: "Intuitive mobile applications designed for everyday usability.",
    introduction:
      "We plan, design, and build mobile applications for Android, iOS, and cross-platform environments — focused on clean user flows, reliable API integration, and thoughtful mobile UI.",
    problems: [
      "Web-only experiences that feel awkward for repeat mobile users.",
      "Inconsistent layouts and navigation across Android and iOS screen sizes.",
      "Overcomplicated mobile flows that frustrate users during key actions.",
    ],
    solutions: [
      "Streamlined mobile UX wireframing and touch-friendly interface systems.",
      "Cross-platform and native-minded builds tailored to project scope and timeline.",
      "Structured backend APIs and authentication ready for mobile consumption.",
    ],
    capabilities: [
      "Android Applications",
      "iOS Applications",
      "Cross-platform Development",
      "Mobile UI/UX",
    ],
    technologies: ["React", "TypeScript", "JavaScript", "Node.js", "REST APIs", "Cloud Technologies"],
    benefits: [
      "Consistent user experience across popular phone screen sizes.",
      "Clear navigation and focused mobile interactions.",
      "Maintainable codebase prepared for iterative releases.",
    ],
    faqs: [
      {
        question: "Should I build native or cross-platform?",
        answer:
          "Cross-platform works well for most business apps seeking efficient shared code; native approaches suit apps with specialized device requirements. We recommend the right option during discovery.",
      },
      {
        question: "Do you handle mobile UI/UX design as well?",
        answer:
          "Yes. We map screens, user journeys, and interactive prototypes before writing application code.",
      },
    ],
    contactQuery: "mobile-app-development",
  },
  {
    slug: "ai-automation",
    number: "04",
    title: "AI & Automation",
    tagline: "Practical intelligent systems that simplify complex workflows.",
    introduction:
      "We help businesses integrate AI capabilities, intelligent assistants, and automated workflows thoughtfully — targeting measurable time savings without unnecessary complexity.",
    problems: [
      "Repetitive manual enquiry sorting, reporting, and data entry consuming staff hours.",
      "Slow response workflows across customer inquiries and internal operations.",
      "Uncertainty around where AI delivers practical value versus hype.",
    ],
    solutions: [
      "Grounded workflow automation connecting forms, APIs, notifications, and databases.",
      "AI-assisted applications and chatbots scoped clearly around real business knowledge.",
      "Data-driven tooling built with Python, structured validation, and human-in-the-loop oversight.",
    ],
    capabilities: [
      "AI-powered Applications",
      "Workflow Automation",
      "Intelligent Chatbots",
      "Data-driven Solutions",
    ],
    technologies: ["Python", "Machine Learning", "Data Science", "Artificial Intelligence", "Node.js", "REST APIs"],
    benefits: [
      "Less time spent on predictable, repetitive operational steps.",
      "More consistent handling of incoming leads and routine requests.",
      "Transparent integrations designed to work safely alongside your team.",
    ],
    faqs: [
      {
        question: "Do I need massive datasets to start with AI automation?",
        answer:
          "Not necessarily. Many high-value automations combine structured workflows with modern pretrained models and your existing documents or business rules.",
      },
      {
        question: "Are AI features kept safe and controllable?",
        answer:
          "Yes. We prioritize clear validation, guardrails, human review points, and privacy-conscious data handling.",
      },
    ],
    contactQuery: "ai-automation",
  },
  {
    slug: "ui-ux-design",
    number: "05",
    title: "UI/UX Design",
    tagline: "Clear, refined interfaces that balance beauty with effortless usability.",
    introduction:
      "We turn complex product ideas into intuitive wireframes, cohesive design systems, and polished interfaces built with strong typography, accessibility, and real engineering handoff in mind.",
    problems: [
      "Confusing navigation and cluttered screens that drive users away.",
      "Inconsistent colors, buttons, and spacing across pages and features.",
      "Designs that look good in static slides but break on real mobile screens.",
    ],
    solutions: [
      "Research-informed information architecture and clear user journeys.",
      "Reusable design tokens, accessible color contrast, and responsive layouts.",
      "Developer-ready component specs and interactive prototypes for smooth builds.",
    ],
    capabilities: [
      "User Research",
      "Wireframing",
      "Interface Design",
      "Interactive Prototyping",
    ],
    technologies: ["Figma", "Design Systems", "Responsive Grids", "WCAG Accessibility", "Prototyping"],
    benefits: [
      "Faster, cleaner development handoff with consistent visual rules.",
      "Better accessibility and readability across desktop and mobile.",
      "Elevated brand perception and clearer conversion paths.",
    ],
    faqs: [
      {
        question: "Can you deliver design systems alongside page designs?",
        answer:
          "Yes. We establish reusable typography, color tokens, spacing rules, and UI component states so your product stays consistent as it grows.",
      },
      {
        question: "Do you design with accessibility in mind?",
        answer:
          "Yes. Color contrast, readable font sizing, focus indicators, and clear form labels are part of our baseline design standard.",
      },
    ],
    contactQuery: "ui-ux-design",
  },
  {
    slug: "digital-marketing",
    number: "06",
    title: "Digital Marketing",
    tagline: "Strategic visibility that connects your brand with the right audience.",
    introduction:
      "We align search engine optimization, content direction, social media campaigns, and digital advertising with clear positioning so businesses grow consistently online.",
    problems: [
      "Strong services or products that potential customers simply cannot find online.",
      "Inconsistent social messaging that weakens brand trust and recognition.",
      "Unclear marketing efforts disconnected from website conversion goals.",
    ],
    solutions: [
      "On-page SEO foundations aligned with clean technical website structure.",
      "Focused content strategy and cohesive digital campaign assets.",
      "Practical channel selection tailored to your audience and budget.",
    ],
    capabilities: [
      "Search Engine Optimization",
      "Social Media Marketing",
      "Content Strategy",
      "Digital Advertising",
    ],
    technologies: ["Technical SEO", "Content Strategy", "Analytics", "Social Channels"],
    benefits: [
      "Stronger alignment between search visibility, brand voice, and website CTAs.",
      "Clearer messaging across digital touchpoints.",
      "Disciplined campaigns focused on genuine enquiries rather than vanity metrics.",
    ],
    faqs: [
      {
        question: "Do you guarantee #1 search rankings?",
        answer:
          "No honest agency can guarantee specific search engine rankings. We focus on solid technical SEO, relevant content, and measurable site improvements.",
      },
      {
        question: "Can digital marketing be paired with a new website launch?",
        answer:
          "Yes. Aligning SEO structure, page copy, metadata, and conversion funnels during the website build creates a stronger starting foundation.",
      },
    ],
    contactQuery: "digital-marketing",
  },
  {
    slug: "cloud-it-solutions",
    number: "07",
    title: "Cloud & IT Solutions",
    tagline: "Reliable deployment pipelines and modern cloud foundations.",
    introduction:
      "We help businesses deploy, integrate, and manage modern cloud infrastructure with practical security, clean Git workflows, and predictable hosting foundations.",
    problems: [
      "Manual, error-prone deployments that slow down updates and risk downtime.",
      "Unstructured hosting configurations with missing security headers or environment hygiene.",
      "Difficulty integrating applications, databases, and third-party APIs cleanly.",
    ],
    solutions: [
      "Git/GitHub version-controlled workflows connected to Vercel, Netlify, or cloud hosting.",
      "Proper environment variable separation, HTTPS setup, and HTTP security headers.",
      "Structured database and API connectivity designed for maintainability.",
    ],
    capabilities: [
      "Cloud Deployment",
      "Cloud Integration",
      "IT Infrastructure",
      "Technical Support",
    ],
    technologies: ["Git", "GitHub", "Vercel", "Netlify", "Cloud Technologies", "PostgreSQL", "MongoDB"],
    benefits: [
      "Predictable, repeatable deployments with easy rollback paths.",
      "Improved baseline security and secret management hygiene.",
      "Dependable foundation for web apps, APIs, and business tools.",
    ],
    faqs: [
      {
        question: "Can you help deploy our existing Next.js or React app to Vercel?",
        answer:
          "Yes. We configure repository pipelines, environment variables, custom domains, HTTPS, and security headers cleanly.",
      },
      {
        question: "Do you provide ongoing technical support?",
        answer:
          "Support and maintenance scopes can be arranged as part of an agreed post-launch plan tailored to your infrastructure.",
      },
    ],
    contactQuery: "cloud-it-solutions",
  },
  {
    slug: "branding-creative",
    number: "08",
    title: "Branding & Creative Design",
    tagline: "Distinctive brand identities built for modern digital screens.",
    introduction:
      "We craft memorable brand marks, cohesive visual systems, typography pairings, and campaign creatives that help startups and businesses stand out with confidence.",
    problems: [
      "Generic visuals that blend into competitors without a recognizable identity.",
      "Logos and color palettes that break down on mobile screens or dark interfaces.",
      "Inconsistent graphic quality across website, social media, and presentations.",
    ],
    solutions: [
      "Original monogram/logo direction paired with disciplined color and typography tokens.",
      "Digital-first brand guidelines engineered to work seamlessly in light and dark modes.",
      "Cohesive visual assets for websites, launches, and social sharing.",
    ],
    capabilities: [
      "Brand Identity",
      "Logo Design",
      "Graphic Design",
      "Creative Campaigns",
    ],
    technologies: ["Figma", "Typography Systems", "Brand Guidelines", "Creative Direction"],
    benefits: [
      "A distinctive, consistent identity across web, product, and social channels.",
      "Scalable vector marks and color rules ready for print and digital.",
      "Stronger first impression and lasting brand recall.",
    ],
    faqs: [
      {
        question: "Will I get scalable files for web and print use?",
        answer:
          "Yes. Brand marks and graphic deliverables are prepared cleanly for both digital interfaces and general presentation/print usage.",
      },
      {
        question: "Can branding be integrated directly into our website build?",
        answer:
          "Yes. Developing brand direction alongside your web design system ensures seamless visual consistency from day one.",
      },
    ],
    contactQuery: "branding-creative-design",
  },
];

export function getServiceDetailBySlug(slug: string): ServiceDetail | undefined {
  return serviceDetails.find((item) => item.slug === slug);
}

export const serviceRouteSlugMap: Record<string, string> = {
  "branding-creative-design": "branding-creative",
};
