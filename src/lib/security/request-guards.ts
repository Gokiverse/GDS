import type { NextRequest } from "next/server";

const MAX_BODY_BYTES = 16 * 1024; // 16 KB hard limit for contact payloads

export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function sanitizeHeaderValue(input: string): string {
  return input.replace(/[\r\n\0]+/g, " ").trim();
}

export function hasJsonContentType(request: NextRequest): boolean {
  const contentType = request.headers.get("content-type") ?? "";
  return contentType.toLowerCase().includes("application/json");
}

function normalizeOrigin(raw: string): string | null {
  try {
    return new URL(raw).origin.toLowerCase();
  } catch {
    return null;
  }
}

export function isAllowedOrigin(request: NextRequest): boolean {
  const originHeader = request.headers.get("origin");
  // Non-browser clients (curl, server health probes) omit Origin.
  if (!originHeader) return true;

  const requestOrigin = normalizeOrigin(originHeader);
  if (!requestOrigin) return false;

  const allowed = new Set<string>();
  allowed.add(request.nextUrl.origin.toLowerCase());

  if (process.env.NEXT_PUBLIC_SITE_URL) {
    const configured = normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL);
    if (configured) allowed.add(configured);
  }

  if (process.env.VERCEL_URL) {
    const preview = normalizeOrigin(`https://${process.env.VERCEL_URL}`);
    if (preview) allowed.add(preview);
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    const prod = normalizeOrigin(
      `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`,
    );
    if (prod) allowed.add(prod);
  }

  if (process.env.NODE_ENV !== "production") {
    allowed.add("http://localhost:3000");
    allowed.add("http://127.0.0.1:3000");
  }

  return allowed.has(requestOrigin);
}

export type BoundedJsonResult =
  | { ok: true; data: unknown }
  | { ok: false; reason: "too_large" | "invalid_json" };

export async function readBoundedJsonBody(
  request: NextRequest,
  maxBytes: number = MAX_BODY_BYTES,
): Promise<BoundedJsonResult> {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
      return { ok: false, reason: "too_large" };
    }
  }

  const rawText = await request.text();
  const actualBytes = new TextEncoder().encode(rawText).byteLength;
  if (actualBytes > maxBytes) {
    return { ok: false, reason: "too_large" };
  }

  try {
    return { ok: true, data: JSON.parse(rawText) };
  } catch {
    return { ok: false, reason: "invalid_json" };
  }
}
