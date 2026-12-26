import type { ContactEnquiryValues } from "@/lib/contact-schema";

export type ContactFieldErrors = Partial<
  Record<keyof ContactEnquiryValues, string>
>;

export interface ContactApiSuccessResponse {
  readonly success: true;
  readonly message: string;
}

export interface ContactApiErrorResponse {
  readonly success: false;
  readonly message: string;
  readonly code:
    | "VALIDATION_ERROR"
    | "RATE_LIMITED"
    | "INVALID_CONTENT_TYPE"
    | "PAYLOAD_TOO_LARGE"
    | "FORBIDDEN_ORIGIN"
    | "EMAIL_NOT_CONFIGURED"
    | "EMAIL_SEND_FAILED"
    | "METHOD_NOT_ALLOWED"
    | "INVALID_JSON"
    | "INTERNAL_ERROR";
  readonly errors?: ContactFieldErrors;
}

export type ContactApiResponse =
  | ContactApiSuccessResponse
  | ContactApiErrorResponse;
