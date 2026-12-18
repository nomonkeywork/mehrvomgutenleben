import { getSchedule } from "@/cms/content";
import { formatSlot, isOfferedSlot, serviceById } from "@/lib/schedule";

// Booking requests: validated here, then emailed to Meike via Resend's REST API (no SDK needed).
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
  const { services, hours } = await getSchedule();
  const service = serviceById(str(body.service, 60), services);
  const slot = str(body.slot, 20);

  if (!name || name.length > 100) return fail(422, "name");
  if (email.length > 200 || !EMAIL_RE.test(email)) return fail(422, "email");
  if (!PHONE_RE.test(phone)) return fail(422, "phone");
  if (!service) return fail(422, "service");
  if (service.needsSlot && !isOfferedSlot(slot, new Date(), hours)) return fail(422, "slot");
  if (body.consent !== true) return fail(422, "consent");

  const { RESEND_API_KEY, BOOKING_TO_EMAIL, BOOKING_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !BOOKING_TO_EMAIL || !BOOKING_FROM_EMAIL) return fail(503, "not_configured");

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
    return fail(502, "send_failed");
  }
  return Response.json({ ok: true });
}
