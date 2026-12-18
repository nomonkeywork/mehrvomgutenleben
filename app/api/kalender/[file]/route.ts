import config from "@payload-config";
import { getPayload } from "payload";
import { isFeedToken } from "@/cms/calendarFeed";
import { bookingsIcs, type FeedBooking } from "@/lib/ics";

// Calendar subscription (Apple Calendar on Mac/iPhone etc.): /api/kalender/<token>.ics, URL shown in the admin under Sprechzeiten.
// Contains clients' names and contact details, so the token is the only key: unknown tokens get a plain 404.
export async function GET(request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (!process.env.DATABASE_URL || !isFeedToken(file.replace(/\.ics$/, ""))) return new Response("Not found", { status: 404 });
  const payload = await getPayload({ config });
  const since = new Date(Date.now() - 90 * 86_400_000).toISOString().slice(0, 10);
  const { docs } = await payload.find({
    collection: "bookings",
    where: { and: [{ status: { in: ["angefragt", "bestaetigt"] } }, { slot: { greater_than_equal: since } }] },
    sort: "slot",
    depth: 0,
    limit: 1000,
    pagination: false,
  });
  const origin = new URL(request.url).origin;
  const ics = bookingsIcs(docs as FeedBooking[], (id) => `${origin}/admin/collections/bookings/${id}`);
  return new Response(ics, {
    headers: { "Content-Type": "text/calendar; charset=utf-8", "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" },
  });
}
