import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations";
import { verifiedContactInfo } from "@/data/supporting-pages";
import { socialLinks } from "@/lib/navigation";
import { Heading, Text } from "@/components/ui";

export function ContactAlternatives() {
  const links: Array<{ label: string; href: string; external?: boolean }> = [];

  if (verifiedContactInfo.email) {
    links.push({
      label: "Email Enquiry",
      href: `mailto:${verifiedContactInfo.email}`,
    });
  }
  if (verifiedContactInfo.whatsappUrl) {
    links.push({
      label: "WhatsApp Enquiry",
      href: verifiedContactInfo.whatsappUrl,
      external: true,
    });
  }
  for (const social of socialLinks) {
    links.push({
      label: social.label,
      href: social.href,
      external: true,
    });
  }

  return (
    <ScrollReveal variant="fade-up" className="rounded-md border border-border bg-surface p-6">
      <Text variant="tech" tone="secondary">
        OTHER WAYS TO CONNECT
      </Text>
      <Heading as="h3" variant="h4" className="mt-2">
        Direct Channels
      </Heading>

      {links.length > 0 ? (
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
      ) : (
        <Text variant="small" tone="secondary" className="mt-3">
          Direct email, WhatsApp, and social links will appear here once
          official accounts and contact details are verified.
        </Text>
      )}
    </ScrollReveal>
  );
}
