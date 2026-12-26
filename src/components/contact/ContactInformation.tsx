import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { ScrollReveal } from "@/components/animations";
import { verifiedContactInfo } from "@/data/supporting-pages";
import { Heading, Text } from "@/components/ui";

export function ContactInformation() {
  const entries = [
    verifiedContactInfo.email
      ? {
          label: "Official Email",
          value: verifiedContactInfo.email,
          href: `mailto:${verifiedContactInfo.email}`,
          Icon: Mail,
        }
      : null,
    verifiedContactInfo.phone
      ? {
          label: "Phone",
          value: verifiedContactInfo.phone,
          href: `tel:${verifiedContactInfo.phone.replace(/\s+/g, "")}`,
          Icon: Phone,
        }
      : null,
    verifiedContactInfo.website
      ? {
          label: "Website",
          value: verifiedContactInfo.website,
          href: verifiedContactInfo.website,
          Icon: Globe,
        }
      : null,
    verifiedContactInfo.location
      ? {
          label: "Location",
          value: verifiedContactInfo.location,
          href: null,
          Icon: MapPin,
        }
      : null,
  ].filter((item) => item !== null);

  return (
    <ScrollReveal variant="fade-up" className="space-y-6">
      <div>
        <Text variant="eyebrow" tone="accent">
          01 / Contact Details
        </Text>
        <Heading as="h2" variant="h2" className="mt-3">
          LET&apos;S START A CONVERSATION.
        </Heading>
        <Text variant="body" tone="secondary" className="mt-3">
          Share your project goals, timeline expectations, or questions using
          the enquiry form.
        </Text>
      </div>

      {entries.length > 0 ? (
        <dl className="divide-y divide-border border-y border-border">
          {entries.map(({ label, value, href, Icon }) => (
            <div key={label} className="flex items-start gap-4 py-4">
              <Icon
                className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                aria-hidden="true"
              />
              <div>
                <dt className="gv-tech text-foreground-secondary">{label}</dt>
                <dd className="gv-body-sm mt-0.5 text-foreground">
                  {href ? (
                    <a
                      href={href}
                      className="gv-link font-medium"
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      target={href.startsWith("http") ? "_blank" : undefined}
                    >
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      ) : (
        <div className="rounded-md border border-border bg-surface p-5">
          <Text variant="tech" tone="accent">
            CONFIGURATION PENDING
          </Text>
          <Text variant="small" tone="secondary" className="mt-2">
            Official email, phone, and business location details have not been
            published yet. Add verified details in{" "}
            <code className="gv-tech text-foreground">
              src/data/supporting-pages.ts
            </code>{" "}
            when confirmed.
          </Text>
        </div>
      )}
    </ScrollReveal>
  );
}
