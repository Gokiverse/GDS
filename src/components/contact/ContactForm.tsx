"use client";

import { useEffect, useRef, useState, type BaseSyntheticEvent } from "react";
import { useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { services } from "@/data/services";
import {
  contactBudgetOptions,
  contactServiceOptions,
  preferredContactMethods,
} from "@/data/supporting-pages";
import { trackSafeEvent } from "@/lib/analytics";
import {
  contactEnquirySchema,
  type ContactEnquiryValues,
} from "@/lib/contact-schema";
import type { ContactApiResponse } from "@/types/contact";
import { cn } from "@/lib/utils";
import { Button, Heading, Text } from "@/components/ui";

const fieldClassName =
  "w-full rounded-sm border border-border-strong bg-background px-4 py-3 text-sm text-foreground placeholder:text-foreground-secondary/80 transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:border-foreground focus:border-accent-text focus:outline-none focus:ring-2 focus:ring-focus-ring/30";

const errorTextClassName = "mt-1.5 text-xs font-medium text-accent-text";

type FormStatus =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string; isRateLimit?: boolean };

export function ContactForm() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<FormStatus>({ kind: "idle" });
  const startedTrackedRef = useRef(false);
  const submittingLockRef = useRef(false);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors },
  } = useForm<ContactEnquiryValues>({
    resolver: zodResolver(contactEnquirySchema),
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      budget: "",
      description: "",
      preferredContact: "",
    },
  });

  // Pre-select service when arriving via `/contact?service=<slug>` from Services page
  useEffect(() => {
    const slug = searchParams.get("service");
    if (!slug) return;
    const match = services.find((item) => item.slug === slug);
    if (match && contactServiceOptions.includes(match.title)) {
      setValue("service", match.title, { shouldValidate: false });
    }
  }, [searchParams, setValue]);

  function handleFormInteraction() {
    if (startedTrackedRef.current) return;
    startedTrackedRef.current = true;
    trackSafeEvent("contact_form_started");
  }

  async function onValidSubmit(
    values: ContactEnquiryValues,
    event?: BaseSyntheticEvent,
  ) {
    setStatus({ kind: "submitting" });

    const formEl =
      event?.target instanceof HTMLFormElement ? event.target : null;
    const websiteValue = formEl
      ? String(new FormData(formEl).get("website") ?? "")
      : "";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          website: websiteValue,
        }),
      });

      const payload = (await response
        .json()
        .catch(() => null)) as ContactApiResponse | null;

      if (response.ok && payload?.success) {
        trackSafeEvent("contact_form_submit_success", {
          service: values.service,
        });
        setStatus({
          kind: "success",
          message: payload.message,
        });
        reset();
        formEl?.reset();
        return;
      }

      if (response.status === 429) {
        trackSafeEvent("contact_form_rate_limited");
        setStatus({
          kind: "error",
          isRateLimit: true,
          message:
            payload && !payload.success
              ? payload.message
              : "Too many enquiry attempts. Please wait a few minutes and try again.",
        });
        return;
      }

      if (
        response.status === 400 &&
        payload &&
        !payload.success &&
        payload.errors
      ) {
        for (const [field, message] of Object.entries(payload.errors)) {
          if (message) {
            setError(field as keyof ContactEnquiryValues, {
              type: "server",
              message,
            });
          }
        }
      }

      trackSafeEvent("contact_form_submit_error", {
        status: response.status,
      });
      setStatus({
        kind: "error",
        message:
          payload && !payload.success
            ? payload.message
            : "We could not submit your enquiry right now. Please try again.",
      });
    } catch {
      trackSafeEvent("contact_form_submit_error", { status: 0 });
      setStatus({
        kind: "error",
        message:
          "Network error. Please check your connection and try again. Your form details have been preserved.",
      });
    } finally {
      // Lock is released by the form submit handler
    }
  }

  async function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    if (submittingLockRef.current) {
      event.preventDefault();
      return;
    }
    submittingLockRef.current = true;
    try {
      await handleSubmit(onValidSubmit)(event);
    } finally {
      submittingLockRef.current = false;
    }
  }

  const isSubmitting = status.kind === "submitting";

  return (
    <div className="rounded-lg border border-border bg-surface p-6 sm:p-8 lg:p-10">
      <div className="mb-8 border-b border-border pb-6">
        <Text variant="eyebrow" tone="accent">
          02 / Project Enquiry
        </Text>
        <Heading as="h2" variant="h2" className="mt-2">
          TELL US ABOUT YOUR PROJECT.
        </Heading>
        <Text variant="small" tone="secondary" className="mt-2">
          Fields marked with <span className="text-foreground">*</span> are
          required.
        </Text>
      </div>

      {/* Accessible Live Submission Status */}
      {status.kind === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="mb-6 flex items-start gap-3 rounded-md border border-accent-text/50 bg-accent-soft p-4 text-accent-soft-foreground"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p className="text-sm font-medium">{status.message}</p>
        </div>
      ) : null}

      {status.kind === "error" ? (
        <div
          role="alert"
          aria-live="assertive"
          className="mb-6 flex items-start gap-3 rounded-md border border-border-strong bg-background-secondary p-4 text-foreground"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-accent-text"
            aria-hidden="true"
          />
          <p className="text-sm font-medium">{status.message}</p>
        </div>
      ) : null}

      <form
        onSubmit={handleFormSubmit}
        onFocus={handleFormInteraction}
        noValidate
        className="space-y-6"
      >
        {/* Hidden Honeypot Anti-Spam Field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {/* Row 1: Name & Email */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              Full Name <span aria-hidden="true">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              aria-required="true"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              disabled={isSubmitting}
              className={cn(
                fieldClassName,
                errors.fullName && "border-accent-text",
                isSubmitting && "opacity-70",
              )}
              {...register("fullName")}
            />
            {errors.fullName ? (
              <p id="fullName-error" role="alert" className={errorTextClassName}>
                {errors.fullName.message}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              Email Address <span aria-hidden="true">*</span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              aria-required="true"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              disabled={isSubmitting}
              className={cn(
                fieldClassName,
                errors.email && "border-accent-text",
                isSubmitting && "opacity-70",
              )}
              {...register("email")}
            />
            {errors.email ? (
              <p id="email-error" role="alert" className={errorTextClassName}>
                {errors.email.message}
              </p>
            ) : null}
          </div>
        </div>

        {/* Row 2: Phone & Company */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              Phone Number{" "}
              <span className="font-normal text-foreground-secondary">
                (Optional)
              </span>
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="Include country code if outside your region"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              disabled={isSubmitting}
              className={cn(
                fieldClassName,
                errors.phone && "border-accent-text",
                isSubmitting && "opacity-70",
              )}
              {...register("phone")}
            />
            {errors.phone ? (
              <p id="phone-error" role="alert" className={errorTextClassName}>
                {errors.phone.message}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="company"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              Company / Organization{" "}
              <span className="font-normal text-foreground-secondary">
                (Optional)
              </span>
            </label>
            <input
              id="company"
              type="text"
              autoComplete="organization"
              placeholder="Company or team name"
              aria-invalid={Boolean(errors.company)}
              aria-describedby={errors.company ? "company-error" : undefined}
              disabled={isSubmitting}
              className={cn(
                fieldClassName,
                errors.company && "border-accent-text",
                isSubmitting && "opacity-70",
              )}
              {...register("company")}
            />
            {errors.company ? (
              <p id="company-error" role="alert" className={errorTextClassName}>
                {errors.company.message}
              </p>
            ) : null}
          </div>
        </div>

        {/* Row 3: Service Required & Estimated Budget */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="service"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              Service Required <span aria-hidden="true">*</span>
            </label>
            <select
              id="service"
              aria-required="true"
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? "service-error" : undefined}
              disabled={isSubmitting}
              className={cn(
                fieldClassName,
                errors.service && "border-accent-text",
                isSubmitting && "opacity-70",
              )}
              {...register("service")}
            >
              <option value="">Select a service</option>
              {contactServiceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.service ? (
              <p id="service-error" role="alert" className={errorTextClassName}>
                {errors.service.message}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="budget"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              Estimated Budget{" "}
              <span className="font-normal text-foreground-secondary">
                (Optional)
              </span>
            </label>
            <select
              id="budget"
              aria-invalid={Boolean(errors.budget)}
              aria-describedby={errors.budget ? "budget-error" : undefined}
              disabled={isSubmitting}
              className={cn(fieldClassName, isSubmitting && "opacity-70")}
              {...register("budget")}
            >
              <option value="">Select budget range</option>
              {contactBudgetOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.budget ? (
              <p id="budget-error" role="alert" className={errorTextClassName}>
                {errors.budget.message}
              </p>
            ) : null}
          </div>
        </div>

        {/* Preferred Contact Method */}
        <div>
          <label
            htmlFor="preferredContact"
            className="mb-2 block text-sm font-medium text-foreground"
          >
            Preferred Contact Method{" "}
            <span className="font-normal text-foreground-secondary">
              (Optional)
            </span>
          </label>
          <select
            id="preferredContact"
            disabled={isSubmitting}
            className={cn(fieldClassName, isSubmitting && "opacity-70")}
            {...register("preferredContact")}
          >
            <option value="">No preference</option>
            {preferredContactMethods.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
        </div>

        {/* Project Description */}
        <div>
          <label
            htmlFor="description"
            className="mb-2 block text-sm font-medium text-foreground"
          >
            Project Description <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="description"
            rows={5}
            placeholder="Tell us about your goals, idea, scope, or timeline..."
            aria-required="true"
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? "description-error" : undefined
            }
            disabled={isSubmitting}
            className={cn(
              fieldClassName,
              "min-h-32 resize-y",
              errors.description && "border-accent-text",
              isSubmitting && "opacity-70",
            )}
            {...register("description")}
          />
          {errors.description ? (
            <p
              id="description-error"
              role="alert"
              className={errorTextClassName}
            >
              {errors.description.message}
            </p>
          ) : null}
        </div>

        {/* Submit */}
        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2
                  className="h-4 w-4 animate-spin"
                  aria-hidden="true"
                />
                <span>Sending Enquiry...</span>
              </>
            ) : (
              <span>Send Enquiry</span>
            )}
          </Button>
          <p className="gv-tech text-foreground-secondary">
            Protected by validation &amp; rate limiting
          </p>
        </div>
      </form>
    </div>
  );
}
