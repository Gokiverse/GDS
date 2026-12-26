import { z } from "zod";
import {
  contactBudgetOptions,
  contactServiceOptions,
  preferredContactMethods,
} from "@/data/supporting-pages";

const noHeaderControlChars = (val: string) => !/[\r\n\0]/.test(val);

export const contactEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer.")
    .refine(noHeaderControlChars, "Please enter a valid name."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Please enter your email address.")
    .max(254, "Email address must be 254 characters or fewer.")
    .email("Please enter a valid email address.")
    .refine(noHeaderControlChars, "Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number must be 30 characters or fewer.")
    .refine(
      (val) => val === "" || /^[+\d\s\-()]{7,30}$/.test(val),
      "Please enter a valid phone number.",
    )
    .optional(),
  company: z
    .string()
    .trim()
    .max(120, "Company name must be 120 characters or fewer.")
    .refine(noHeaderControlChars, "Please enter a valid company name.")
    .optional(),
  service: z
    .string()
    .trim()
    .refine(
      (val) => contactServiceOptions.includes(val),
      "Please select an approved service option.",
    ),
  budget: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || contactBudgetOptions.includes(val),
      "Please select a valid budget range.",
    )
    .optional(),
  description: z
    .string()
    .trim()
    .min(15, "Please describe your project (at least 15 characters).")
    .max(2500, "Description must be 2,500 characters or fewer."),
  preferredContact: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || preferredContactMethods.includes(val),
      "Please select a preferred contact method.",
    )
    .optional(),
});

/**
 * Extended schema used by POST /api/contact to inspect the hidden honeypot field.
 */
export const contactApiPayloadSchema = contactEnquirySchema.extend({
  website: z.string().max(200).optional(),
});

export type ContactEnquiryValues = z.infer<typeof contactEnquirySchema>;
export type ContactApiPayload = z.infer<typeof contactApiPayloadSchema>;
