import { createHmac, timingSafeEqual } from "node:crypto";

// Link in every booking e-mail (/termin/<token>): change or cancel without an account. Stateless: id + HMAC from PAYLOAD_SECRET.
const sig = (id: string) => createHmac("sha256", process.env.PAYLOAD_SECRET ?? "").update(`booking:${id}`).digest("base64url").slice(0, 24);

export const bookingToken = (id: string | number) => `${id}-${sig(String(id))}`;

/** The booking id, or null when the token is not one we issued. */
export function bookingIdFrom(token: string): string | null {
  const m = /^(\d{1,12})-([\w-]{24})$/.exec(token);
  if (!m || !process.env.PAYLOAD_SECRET) return null;
  const want = Buffer.from(sig(m[1]));
  return timingSafeEqual(Buffer.from(m[2]), want) ? m[1] : null;
}
