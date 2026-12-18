import { revalidateTag } from "next/cache";

/** Every page reads its content through the "cms" cache tag (cms/content.ts); a save refreshes them all. */
export function revalidateContent<T>({ doc, req }: { doc: T; req: { payload: { logger: { warn: (m: string) => void } } } }): T {
  // autosaved drafts only show in the live preview, which reads uncached
  if ((doc as { _status?: string })?._status === "draft") return doc;
  try {
    revalidateTag("cms", { expire: 0 });
  } catch {
    // outside a Next.js request (seed script, migrations) there is no cache to clear
    req.payload.logger.warn("revalidateTag skipped: no Next.js context");
  }
  return doc;
}
