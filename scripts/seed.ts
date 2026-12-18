// npm run seed [-- --force]
// Uploads the site photos (public/images) into the media library and saves every CMS global with the
// default content from lib/content. Globals that were already saved are skipped unless --force.
// Image imports resolve to { src: <absolute file path> } here (scripts/cli-assets.mjs).
import config from "@payload-config";
import path from "node:path";
import { getPayload } from "payload";
import { registry, slugs } from "../cms/registry";
import { isImg, toCms } from "../cms/schema";

type Img = { src: { src: string }; alt: string };
const force = process.argv.includes("--force");
const payload = await getPayload({ config });

function collect(v: unknown, out: Img[] = []): Img[] {
  if (isImg(v)) out.push(v as unknown as Img);
  else if (Array.isArray(v)) v.forEach((x) => collect(x, out));
  else if (v && typeof v === "object") Object.values(v).forEach((x) => collect(x, out));
  return out;
}

const ids = new Map<string, number | string>();
for (const img of collect(Object.values(registry).map((e) => e.defaults))) {
  const filename = path.basename(img.src.src);
  if (ids.has(filename)) continue;
  const found = await payload.find({ collection: "media", where: { filename: { equals: filename } }, limit: 1 });
  const doc = found.docs[0] ?? (await payload.create({ collection: "media", data: { alt: img.alt }, filePath: img.src.src }));
  ids.set(filename, doc.id);
  payload.logger.info(`${found.docs[0] ? "Bild vorhanden" : "Bild hochgeladen"}: ${filename}`);
}

for (const slug of slugs) {
  const current = await payload.findGlobal({ slug, depth: 0 });
  if (current.updatedAt && !force) {
    payload.logger.info(`${slug}: schon gespeichert, übersprungen (--force überschreibt)`);
    continue;
  }
  const data = toCms(registry[slug].defaults, (img) => ids.get(path.basename((img.src as { src: string }).src)));
  // globals have drafts: publish, or the content would only exist as a draft
  await payload.updateGlobal({ slug, data: { ...(data as Record<string, unknown>), _status: "published" } });
  payload.logger.info(`${slug}: gespeichert`);
}
process.exit(0);
