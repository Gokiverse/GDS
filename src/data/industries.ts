export interface IndustryItem {
  readonly number: string;
  readonly name: string;
  readonly challenge: string;
  readonly solution: string;
}

/**
 * Target industries where GOKIVERSE Digital Solutions can apply its capabilities.
 * Does not claim verified prior clients without permissioned case studies.
 */
export const industries: readonly IndustryItem[] = [
  {
    number: "01",
    name: "Travel & Tourism",
    challenge:
      "Manual itinerary inquiries, outdated booking flows, and weak mobile presentation reduce conversions.",
    solution:
      "Fast responsive websites, structured package discovery, WhatsApp lead flows, and SEO-ready destination content.",
  },
  {
    number: "02",
    name: "Healthcare",
    challenge:
      "Patients struggle to find clear service details, appointment guidance, and accessible information on mobile.",
    solution:
      "Accessible, calm interfaces with clear appointment enquiry workflows, privacy-conscious forms, and structured service pages.",
  },
  {
    number: "03",
    name: "Education",
    challenge:
      "Fragmented portals, hard-to-navigate course catalogs, and slow mobile access hinder learner engagement.",
    solution:
      "Structured web platforms, clear course hierarchies, intuitive student dashboards, and automated inquiry routing.",
  },
  {
    number: "04",
    name: "E-commerce",
    challenge:
      "Slow storefronts, confusing checkout flows, and poor product discovery hurt sales and repeat visits.",
    solution:
      "Performance-tuned storefronts, clean category filtering, responsive product layouts, and conversion-focused UI/UX.",
  },
  {
    number: "05",
    name: "Real Estate",
    challenge:
      "Property listings often look cluttered on phones and lack fast direct inquiry pathways.",
    solution:
      "Editorial property showcase sites, structured filters, map integration, and instant WhatsApp/form lead capture.",
  },
  {
    number: "06",
    name: "Hospitality",
    challenge:
      "Guests expect seamless menu, booking, and catering inquiry experiences directly from their phones.",
    solution:
      "Visual-first responsive websites with clear inquiry forms, service highlights, and local SEO structure.",
  },
  {
    number: "07",
    name: "Startups",
    challenge:
      "Early-stage teams need credible digital presence and scalable product foundations without wasted complexity.",
    solution:
      "Brand identity systems, high-converting launch websites, MVPs, and clean TypeScript/Next.js architecture.",
  },
  {
    number: "08",
    name: "Enterprise Businesses",
    challenge:
      "Disconnected internal tools and manual processes slow down growing teams across departments.",
    solution:
      "Custom software systems, API integrations, cloud deployment pipelines, and practical AI workflow automation.",
  },
];
