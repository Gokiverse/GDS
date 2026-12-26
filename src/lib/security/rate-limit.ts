import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import type { NextRequest } from "next/server";

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const MAX_LOCAL_KEYS = 500;

export interface RateLimitResult {
  readonly allowed: boolean;
  readonly retryAfterSeconds: number;
  readonly mode: "distributed" | "local-fallback";
}

// Lazy singleton for Upstash Redis when credentials are configured
let upstashLimiter: Ratelimit | null = null;

function getUpstashLimiter(): Ratelimit | null {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!url || !token) return null;

  if (!upstashLimiter) {
    const redis = new Redis({ url, token });
    upstashLimiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(MAX_REQUESTS_PER_WINDOW, "10 m"),
      prefix: "gokiverse:contact",
      analytics: false,
    });
  }

  return upstashLimiter;
}

/**
 * Local fallback store used strictly when Upstash Redis credentials are unset
 * (e.g., local development). Not shared across serverless instances in production.
 */
const localBuckets = new Map<string, number[]>();

function checkLocalFallback(ip: string): RateLimitResult {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;

  if (localBuckets.size > MAX_LOCAL_KEYS) {
    for (const [key, timestamps] of localBuckets.entries()) {
      const fresh = timestamps.filter((ts) => ts > windowStart);
      if (fresh.length === 0) {
        localBuckets.delete(key);
      } else {
        localBuckets.set(key, fresh);
      }
    }
  }

  const existing = (localBuckets.get(ip) ?? []).filter((ts) => ts > windowStart);

  if (existing.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = existing[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + WINDOW_MS - now) / 1000),
    );
    localBuckets.set(ip, existing);
    return {
      allowed: false,
      retryAfterSeconds,
      mode: "local-fallback",
    };
  }

  existing.push(now);
  localBuckets.set(ip, existing);
  return {
    allowed: true,
    retryAfterSeconds: 0,
    mode: "local-fallback",
  };
}

export function extractClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "unknown";
}

export async function checkContactRateLimit(
  request: NextRequest,
): Promise<RateLimitResult> {
  const ip = extractClientIp(request);
  const limiter = getUpstashLimiter();

  if (limiter) {
    try {
      const result = await limiter.limit(ip);
      const retryAfterSeconds = result.success
        ? 0
        : Math.max(1, Math.ceil((result.reset - Date.now()) / 1000));

      return {
        allowed: result.success,
        retryAfterSeconds,
        mode: "distributed",
      };
    } catch {
      console.error("[contact-rate-limit] Distributed store unavailable.");
      return checkLocalFallback(ip);
    }
  }

  return checkLocalFallback(ip);
}
