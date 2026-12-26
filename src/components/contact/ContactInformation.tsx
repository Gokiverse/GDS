import { ArrowUpRight, Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ScrollReveal } from "@/components/animations";
import { officialContact } from "@/lib/site";
import { buttonVariants, Heading, Text } from "@/components/ui";

export function ContactInformation() {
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
          Reach us directly via email, phone, WhatsApp, or share your project
          requirements using the enquiry form.
        </Text>
      </div>

      <dl className="divide-y divide-border border-y border-border">
        <div className="flex items-start gap-4 py-4">
          <Mail
            className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
            aria-hidden="true"
          />
          <div>
            <dt className="gv-tech text-foreground-secondary">Business Email</dt>
            <dd className="gv-body-sm mt-0.5 text-foreground">
              <a
                href={`mailto:${officialContact.email}`}
                className="gv-link font-medium"
              >
                {officialContact.email}
              </a>
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-4 py-4">
          <Phone
            className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
            aria-hidden="true"
          />
          <div>
            <dt className="gv-tech text-foreground-secondary">Phone</dt>
            <dd className="gv-body-sm mt-0.5 text-foreground">
              <a
                href={officialContact.phoneHref}
                className="gv-link font-medium"
              >
                {officialContact.phoneDisplay}
              </a>
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-4 py-4">
          <MapPin
            className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
            aria-hidden="true"
          />
          <div>
            <dt className="gv-tech text-foreground-secondary">Location</dt>
            <dd className="gv-body-sm mt-0.5 text-foreground">
              {officialContact.location}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-4 py-4">
          <Globe
            className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
            aria-hidden="true"
          />
          <div>
            <dt className="gv-tech text-foreground-secondary">Website</dt>
            <dd className="gv-body-sm mt-0.5 text-foreground">
              <a
                href="https://gokiversedigitalsolution.com"
                target="_blank"
                rel="noopener noreferrer"
                className="gv-link inline-flex items-center gap-1 font-medium"
              >
                <span>gokiversedigitalsolution.com</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </dd>
          </div>
        </div>
      </dl>

      {/* Primary Direct WhatsApp Enquiry CTA */}
      <a
        href={officialContact.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonVariants({
          variant: "outline",
          size: "md",
          fullWidth: true,
        })}
      >
        <MessageCircle className="h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
        <span>WhatsApp Enquiry</span>
        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </a>

      {/* Location Map (Chennai, Tamil Nadu, India) */}
      <div className="overflow-hidden rounded-md border border-border bg-surface">
        <iframe
          title="GOKIVERSE Digital Solutions location — Chennai, Tamil Nadu, India"
          src={officialContact.mapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-52 w-full border-0"
        />
        <div className="flex items-center justify-between border-t border-border px-4 py-2.5">
          <span className="gv-tech text-foreground-secondary">
            Chennai, Tamil Nadu, India
          </span>
          <a
            href={officialContact.mapsLinkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gv-link gv-tech inline-flex items-center gap-1"
          >
            <span>Open Maps</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </ScrollReveal>
  );
}
