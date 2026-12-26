import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations";
import { officialContact } from "@/lib/site";
import { socialLinks } from "@/lib/navigation";
import { Heading, Text } from "@/components/ui";

export function ContactAlternatives() {
  const links: Array<{ label: string; href: string; external?: boolean }> = [
    { label: "Email Enquiry", href: `mailto:${officialContact.email}` },
    { label: "Call Directly", href: officialContact.phoneHref },
    {
      label: "WhatsApp Enquiry",
      href: officialContact.whatsappUrl,
      external: true,
    },
    ...socialLinks.map((s) => ({ label: s.label, href: s.href, external: true })),
  ];

  return (
    <ScrollReveal
      variant="fade-up"
      className="rounded-md border border-border bg-surface p-6"
    >
      <Text variant="tech" tone="secondary">
        OTHER WAYS TO CONNECT
      </Text>
      <Heading as="h3" variant="h4" className="mt-2">
        Direct Channels
      </Heading>

      <ul className="mt-4 space-y-2.5">
        {links.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="gv-link gv-body-sm inline-flex items-center gap-1.5 font-medium"
            >
              <span>{item.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </ScrollReveal>
  );
}
