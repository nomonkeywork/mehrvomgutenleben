import config from "@payload-config";
import { getPayload } from "payload";
import { getBookingSchedule } from "@/cms/content";
import { formatSlot, isBlocked, isOfferedSlot, serviceById, serviceMinutes } from "@/lib/schedule";

// Booking requests: validated here, saved as "Terminanfrage" (status angefragt) for Meike to confirm in the admin,
// and emailed to her via Resend's REST API (no SDK needed) when that is configured.
// Env (Vercel → Settings → Environment Variables):
//   RESEND_API_KEY       Resend API key
//   BOOKING_TO_EMAIL     where requests go (Meike)
//   BOOKING_FROM_EMAIL   verified sender, e.g. "Terminanfrage <termine@mehrvomgutenleben.de>"
// Only Meike is emailed (visitor address goes into reply_to), so the form can't be used to spam third parties.

type Body = { name?: unknown; email?: unknown; phone?: unknown; service?: unknown; slot?: unknown; consent?: unknown; website?: unknown };

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max + 1) : "");
const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/;
const PHONE_RE = /^[+()\d\s/-]{0,40}$/;
// Strip line breaks so user input can't add extra lines/headers to the email.
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });

export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return fail(400, "invalid_json");
  }

  // Honeypot: real visitors never fill the hidden "website" field. Pretend success to bots.
  if (str(body.website, 200)) return Response.json({ ok: true });

  const name = oneLine(str(body.name, 100));
  const email = str(body.email, 200);
  const phone = str(body.phone, 40);
  const { services, hours, blocks } = await getBookingSchedule();
  const service = serviceById(str(body.service, 60), services);
  const slot = str(body.slot, 20);

  if (!name || name.length > 100) return fail(422, "name");
  if (email.length > 200 || !EMAIL_RE.test(email)) return fail(422, "email");
  if (!PHONE_RE.test(phone)) return fail(422, "phone");
  if (!service) return fail(422, "service");
  if (service.needsSlot && (!isOfferedSlot(slot, new Date(), hours) || isBlocked(slot, blocks))) return fail(422, "slot");
  if (body.consent !== true) return fail(422, "consent");

  // Save the request. Without a database (local dev, preview deployments) only the e-mail goes out.
  let saved: { id: number | string } | null = null;
  if (process.env.DATABASE_URL) {
    const payload = await getPayload({ config });
    // shortcut: per-address cap against flooding; add Vercel BotID / a rate limit if spam shows up anyway
    const open = await payload.count({ collection: "bookings", where: { and: [{ email: { equals: email } }, { status: { equals: "angefragt" } }] } });
    if (open.totalDocs >= 3) return fail(429, "too_many");
    saved = await payload.create({
      collection: "bookings",
      data: { status: "angefragt", slot: service.needsSlot ? slot : "", minutes: serviceMinutes(service), service: service.title, name, email, phone },
    });
  }

  const { RESEND_API_KEY, BOOKING_TO_EMAIL, BOOKING_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !BOOKING_TO_EMAIL || !BOOKING_FROM_EMAIL) return saved ? Response.json({ ok: true }) : fail(503, "not_configured");

  const when = service.needsSlot ? formatSlot(slot) : "nach Absprache";
  const text = [
    "Neue Terminanfrage über mehrvomgutenleben.de",
    "",
    `Leistung:    ${service.title}${service.price ? ` (${service.price})` : ""}`,
    `Wunschtermin: ${when}`,
    `Name:        ${name}`,
    `E-Mail:      ${email}`,
    `Telefon:     ${phone || "–"}`,
    "",
    "Der Termin ist noch nicht bestätigt. Bitte mit der Person Kontakt aufnehmen (Antworten geht direkt an sie).",
    ...(saved ? ["", `Annehmen oder ablehnen: ${new URL(request.url).origin}/admin/collections/bookings/${saved.id}`] : []),
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: BOOKING_FROM_EMAIL,
      to: [BOOKING_TO_EMAIL],
      reply_to: email,
      subject: oneLine(`Terminanfrage: ${service.title} – ${when}`),
      text,
    }),
  });
  // Don't log request bodies: they contain personal data.
  if (!res.ok) {
    console.error("booking: resend failed", res.status);
    // already saved: Meike sees it in the admin, so the visitor is done
    if (!saved) return fail(502, "send_failed");
  }
  return Response.json({ ok: true });
}
