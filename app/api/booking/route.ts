import config from "@payload-config";
import { getPayload } from "payload";
import { getBookingSchedule } from "@/cms/content";
import { isBlocked, isOfferedSlot, serviceById, serviceMinutes } from "@/lib/schedule";

// Booking requests: validated here and saved as "Terminanfrage" (status angefragt) for Meike to confirm in the admin.
// Saving sends the confirmation to the person and the notification to Meike (cms/collections/Bookings.ts → cms/mail.ts).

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

  if (!process.env.DATABASE_URL) return fail(503, "not_configured");
  const payload = await getPayload({ config });
  // shortcut: per-address cap against flooding; add Vercel BotID / a rate limit if spam shows up anyway
  const open = await payload.count({ collection: "bookings", where: { and: [{ email: { equals: email } }, { status: { equals: "angefragt" } }] } });
  if (open.totalDocs >= 3) return fail(429, "too_many");
  await payload.create({
    collection: "bookings",
    data: { status: "angefragt", slot: service.needsSlot ? slot : "", minutes: serviceMinutes(service), service: service.title, name, email, phone },
    context: { source: "website" },
  });
  return Response.json({ ok: true });
}
