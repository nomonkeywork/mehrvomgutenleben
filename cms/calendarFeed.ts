import { createHmac, timingSafeEqual } from "node:crypto";

/** Secret part of the calendar feed URL, derived from PAYLOAD_SECRET (no extra env var; changes if the secret is rotated). */
export function feedToken(): string | null {
  const secret = process.env.PAYLOAD_SECRET;
  return secret ? createHmac("sha256", secret).update("calendar-feed").digest("base64url").slice(0, 32) : null;
}

export function isFeedToken(given: string): boolean {
  const token = feedToken();
  return Boolean(token) && given.length === token!.length && timingSafeEqual(Buffer.from(given), Buffer.from(token!));
}
