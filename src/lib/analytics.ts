"use client";

import { track } from "@vercel/analytics";

/**
 * Privacy-safe analytics wrapper.
 * Never pass names, emails, phone numbers, company names, or descriptions.
 */
export type SafeAnalyticsEvent =
  | "contact_form_started"
  | "contact_form_submit_success"
  | "contact_form_submit_error"
  | "contact_form_rate_limited";

export function trackSafeEvent(
  event: SafeAnalyticsEvent,
  properties?: Record<string, string | number | boolean>,
): void {
  try {
    track(event, properties);
  } catch {
    // Analytics must never interrupt core user interactions.
  }
}
