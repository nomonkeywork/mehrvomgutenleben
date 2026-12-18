import config from "@payload-config";
import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import { getPayload } from "payload";
import type { Block, Service } from "@/lib/schedule";
import { calendarBlocks, icloudUrl } from "@/lib/blockedCalendar";
import { registry, type Slug } from "./registry";
import { fromCms } from "./schema";

export type Content<S extends Slug> = (typeof registry)[S]["defaults"];

/** A page's content from the CMS; the defaults from lib/content until it has been saved once (or without a database). */
export async function getContent<S extends Slug>(slug: S): Promise<Content<S>> {
  "use cache";
  cacheTag("cms"); // cleared on every save (cms/revalidate.ts)
  cacheLife("max");
  const defaults = registry[slug].defaults as Content<S>;
  if (!process.env.DATABASE_URL) return defaults;
  const payload = await getPayload({ config });
  // In draft mode (live preview) Next.js re-runs this on every request and the latest draft is shown.
  const { isEnabled: draft } = await draftMode();
  const doc = await payload.findGlobal({ slug, depth: 1, draft });
  return doc.updatedAt ? fromCms(doc, defaults) : defaults;
}

/** Confirmed appointments (CMS "Terminanfragen"), only start + length. Cleared with the cms tag on every save. */
async function getBlocks(): Promise<Block[]> {
  "use cache";
  cacheTag("cms");
  cacheLife("max");
  if (!process.env.DATABASE_URL) return [];
  const payload = await getPayload({ config });
  // shortcut: newest 500 confirmed only; past ones don't matter, add a date filter if that ever gets close
  const { docs } = await payload.find({ collection: "bookings", where: { status: { equals: "bestaetigt" } }, select: { slot: true, minutes: true }, sort: "-slot", limit: 500, depth: 0 });
  return docs.flatMap((d) => (d.slot ? [{ slot: String(d.slot), minutes: Number(d.minutes) || 60 }] : []));
}

/** Busy times from Meike's public iCloud calendar (Leistungen & Sprechzeiten → Blockierte Zeiten), re-read every 5 minutes.
 *  On any error nothing is blocked: requests still need her confirmation, so a missed block can't double-book. */
async function getCalendarBlocks(url: string): Promise<Block[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return calendarBlocks(await res.text(), new Date());
  } catch (e) {
    console.error("iCloud-Kalender (blockierte Zeiten) nicht lesbar:", e);
    return [];
  }
}

/** getSchedule plus the iCloud busy times: for the pages and API that show or check free slots (not the footer etc.,
 *  which would otherwise re-render every 5 minutes too). */
export async function getBookingSchedule() {
  const [s, icloud] = await Promise.all([getSchedule(), getIcloudBlocks()]);
  return icloud.length ? { ...s, blocks: [...s.blocks, ...icloud] } : s;
}

/** Only the iCloud busy times (also shown in the admin week calendar). */
export async function getIcloudBlocks(): Promise<Block[]> {
  const url = icloudUrl((await getContent("termine")).blockedCalendar);
  return url ? getCalendarBlocks(url) : [];
}

/** Bookable services, opening hours and confirmed appointments in the shape lib/schedule.ts works with. */
export async function getSchedule() {
  const [t, blocks] = await Promise.all([getContent("termine"), getBlocks()]);
  return {
    blocks,
    services: t.services as Service[],
    hours: {
      weeklyHours: t.hours.map((h) => (h.start && h.end ? ([h.start, h.end] as [string, string]) : null)),
      closedDates: t.closedDates,
    },
    blockedCalendar: t.blockedCalendar,
  };
}
