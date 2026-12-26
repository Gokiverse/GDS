import { NextResponse, type NextRequest } from "next/server";
import { contactApiPayloadSchema } from "@/lib/contact-schema";
import { sendContactEmails } from "@/lib/email/send-contact-email";
import { checkContactRateLimit } from "@/lib/security/rate-limit";
import {
  hasJsonContentType,
  isAllowedOrigin,
  readBoundedJsonBody,
} from "@/lib/security/request-guards";
import type {
  ContactApiErrorResponse,
  ContactApiSuccessResponse,
  ContactFieldErrors,
} from "@/types/contact";

function jsonError(
  status: number,
  body: ContactApiErrorResponse,
  headers?: HeadersInit,
) {
  return NextResponse.json<ContactApiErrorResponse>(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...headers,
    },
  });
}

function methodNotAllowed() {
  return jsonError(
    405,
    {
      success: false,
      code: "METHOD_NOT_ALLOWED",
      message: "Method not allowed. Use POST to submit an enquiry.",
    },
    { Allow: "POST" },
  );
}

export async function POST(request: NextRequest) {
  try {
    // 1. Origin validation against cross-site submissions
    if (!isAllowedOrigin(request)) {
      return jsonError(403, {
        success: false,
        code: "FORBIDDEN_ORIGIN",
        message: "This request origin is not permitted.",
      });
    }

    // 2. Content-type validation
    if (!hasJsonContentType(request)) {
      return jsonError(415, {
        success: false,
        code: "INVALID_CONTENT_TYPE",
        message: "Requests must use the application/json content type.",
      });
    }

    // 3. Per-IP rate limiting (Upstash Redis distributed store when configured)
    const rateLimit = await checkContactRateLimit(request);
    if (!rateLimit.allowed) {
      return jsonError(
        429,
        {
          success: false,
          code: "RATE_LIMITED",
          message:
            "Too many enquiry attempts. Please wait a few minutes and try again.",
        },
        { "Retry-After": String(rateLimit.retryAfterSeconds) },
      );
    }

    // 4. Bounded body size read + safe JSON parsing
    const bodyResult = await readBoundedJsonBody(request);
    if (!bodyResult.ok) {
      if (bodyResult.reason === "too_large") {
        return jsonError(413, {
          success: false,
          code: "PAYLOAD_TOO_LARGE",
          message: "Submitted enquiry payload is too large.",
        });
      }

      return jsonError(400, {
        success: false,
        code: "INVALID_JSON",
        message: "Request body must be valid JSON.",
      });
    }

    // 5. Server-side Zod validation
    const parsed = contactApiPayloadSchema.safeParse(bodyResult.data);
    if (!parsed.success) {
      const fieldErrors: ContactFieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          typeof key === "string" &&
          key !== "website" &&
          !(key in fieldErrors)
        ) {
          fieldErrors[key as keyof ContactFieldErrors] = issue.message;
        }
      }

      return jsonError(400, {
        success: false,
        code: "VALIDATION_ERROR",
        message: "Please check your submitted information.",
        errors: fieldErrors,
      });
    }

    // 6. Silent honeypot handling (never reveal detection details or send email)
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json<ContactApiSuccessResponse>(
        {
          success: true,
          message:
            "Thank you! Your enquiry has been successfully submitted. We'll be in touch.",
        },
        { status: 200, headers: { "Cache-Control": "no-store" } },
      );
    }

    // Strip honeypot before passing enquiry data to the email service
    const { website: _ignoredHoneypot, ...enquiry } = parsed.data;
    void _ignoredHoneypot;

    // 7. Send email notification (+ optional auto-reply) via Resend
    const emailResult = await sendContactEmails(enquiry);
    if (!emailResult.ok) {
      if (emailResult.reason === "not_configured") {
        return jsonError(503, {
          success: false,
          code: "EMAIL_NOT_CONFIGURED",
          message:
            "Email delivery is not configured yet. Your enquiry was not sent.",
        });
      }

      return jsonError(502, {
        success: false,
        code: "EMAIL_SEND_FAILED",
        message:
          "We could not deliver your enquiry right now. Please try again shortly.",
      });
    }

    return NextResponse.json<ContactApiSuccessResponse>(
      {
        success: true,
        message:
          "Thank you! Your enquiry has been successfully submitted. We'll be in touch.",
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    console.error("[contact-api] Unexpected server error.");
    return jsonError(500, {
      success: false,
      code: "INTERNAL_ERROR",
      message: "An unexpected error occurred while processing your enquiry.",
    });
  }
}

export function GET() {
  return methodNotAllowed();
}

export function PUT() {
  return methodNotAllowed();
}

export function PATCH() {
  return methodNotAllowed();
}

export function DELETE() {
  return methodNotAllowed();
}
