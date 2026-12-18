import config from "@payload-config";
import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import { getPayload } from "payload";
import type { Service } from "@/lib/schedule";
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

/** Bookable services and opening hours in the shape lib/schedule.ts works with. */
export async function getSchedule() {
  const t = await getContent("termine");
  return {
    services: t.services as Service[],
    hours: {
      weeklyHours: t.hours.map((h) => (h.start && h.end ? ([h.start, h.end] as [string, string]) : null)),
      closedDates: t.closedDates,
    },
  };
}
