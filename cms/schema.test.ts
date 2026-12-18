import { test } from "node:test";
import assert from "node:assert/strict";
import { fieldsFrom, fromCms, toCms } from "./schema.ts";

const img = { src: { src: "/a.jpg", width: 10, height: 10 }, alt: "Foto" };
const def = {
  title: "Hallo",
  bullets: ["eins", "zwei"],
  stats: [{ value: "1", label: "A", sub: "x" }, { value: "2", label: "B" }],
  groups: [{ id: "anker", rows: [{ name: "R" }] }],
  image: img,
};

test("toCms wraps string lists, renames id and maps images to media ids", () => {
  const cms = toCms(def, () => 7) as Record<string, unknown>;
  assert.deepEqual(cms.bullets, [{ value: "eins" }, { value: "zwei" }]);
  assert.deepEqual(cms.groups, [{ anchorId: "anker", rows: [{ name: "R" }] }]);
  assert.deepEqual(cms.image, { src: 7, alt: "Foto" });
});

test("fromCms round-trips and keeps CMS values, including added rows and cleared optional fields", () => {
  const json = (x: unknown) => JSON.parse(JSON.stringify(x));
  assert.deepEqual(json(fromCms(toCms(def), def)), def);
  const cms = {
    title: "Neu",
    bullets: [{ id: "r1", value: "drei" }],
    stats: [{ id: "r1", value: "1", label: "A", sub: null }, { id: "r2", value: "9", label: "C", sub: "neu" }, { value: "3", label: "D" }],
    groups: [],
    image: { src: { url: "/api/media/file/b.jpg", width: 4, height: 3, blurDataURL: "data:x" }, alt: "Neu" },
  };
  assert.deepEqual(fromCms(cms, def), {
    title: "Neu",
    bullets: ["drei"],
    stats: [{ value: "1", label: "A", sub: undefined }, { value: "9", label: "C", sub: "neu" }, { value: "3", label: "D", sub: undefined }],
    groups: [],
    image: { src: { src: "/api/media/file/b.jpg", width: 4, height: 3, blurDataURL: "data:x" }, alt: "Neu" },
  });
});

test("fromCms keeps the default photo when no image is uploaded", () => {
  assert.equal(fromCms({ src: null, alt: "x" }, img).src, img.src);
});

type F = { type: string; name: string; defaultValue?: unknown; admin?: unknown; fields: F[] };

test("fieldsFrom infers field types, defaults only on top-level values", () => {
  const [title, bullets, stats, groups, image] = fieldsFrom(def, "", { "groups.id": { admin: { readOnly: true } } }) as unknown as F[];
  assert.equal(title.type, "text");
  assert.equal(title.defaultValue, "Hallo");
  assert.equal(bullets.type, "array");
  assert.deepEqual(bullets.fields.map((f) => f.name), ["value"]);
  assert.equal(bullets.fields[0].defaultValue, undefined);
  assert.deepEqual(stats.fields.map((f) => f.name), ["value", "label", "sub"]);
  assert.equal(groups.fields[0].name, "anchorId");
  assert.deepEqual(groups.fields[0].admin, { readOnly: true });
  assert.equal(image.fields[0].type, "upload");
});
