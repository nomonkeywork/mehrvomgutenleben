import config from "@payload-config";
import { getPayload } from "payload";
import { getBookingSchedule } from "@/cms/content";
import { bookingIdFrom } from "@/lib/email/bookingToken";
import { berlinDate, isBlocked, isOfferedSlot } from "@/lib/schedule";

// The person changes or cancels their booking via the link in their e-mail (no account). Saving sends the mails
// (cms/collections/Bookings.ts, context source "kunde"). A change goes back to "angefragt" for Meike to confirm.

const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });
const nowSlot = () => {
  const now = new Date();
  return `${berlinDate(now)}T${now.toLocaleTimeString("de-DE", { timeZone: "Europe/Berlin", hour: "2-digit", minute: "2-digit", hour12: false })}`;
};

export async function POST(request: Request, { params }: { params: Promise<{ token: string }> }) {
  const id = bookingIdFrom((await params).token);
  if (!id || !process.env.DATABASE_URL) return fail(404, "not_found");
  const body = (await request.json().catch(() => ({}))) as { action?: unknown; slot?: unknown };
  const payload = await getPayload({ config });
  const b = await payload.findByID({ collection: "bookings", id, depth: 0, disableErrors: true });
  if (!b) return fail(404, "not_found");
  if (b.status !== "angefragt" && b.status !== "bestaetigt") return fail(409, "closed");
  if (b.slot && b.slot <= nowSlot()) return fail(409, "past");

  if (body.action === "cancel") {
    await payload.update({ collection: "bookings", id, data: { status: "storniert" }, context: { source: "kunde" } });
    return Response.json({ ok: true });
  }
  if (body.action === "change") {
    const slot = typeof body.slot === "string" ? body.slot : "";
    if (!b.slot) return fail(422, "no_slot"); // courses are arranged individually
    const { hours, blocks } = await getBookingSchedule();
    // its own confirmed time doesn't block the move
    const others = blocks.filter((x) => !(x.slot === b.slot && x.minutes === (b.minutes || 60)));
    if (slot === b.slot || !isOfferedSlot(slot, new Date(), hours) || isBlocked(slot, others)) return fail(422, "slot");
    await payload.update({ collection: "bookings", id, data: { slot, status: "angefragt" }, context: { source: "kunde" } });
    return Response.json({ ok: true });
  }
  return fail(400, "action");
}
