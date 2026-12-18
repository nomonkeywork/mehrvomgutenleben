import config from "@payload-config";
import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import { getPayload } from "payload";
import type { Block, Service } from "@/lib/schedule";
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
  };
}
