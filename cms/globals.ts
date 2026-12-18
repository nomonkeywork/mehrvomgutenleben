import type { GlobalConfig } from "payload";
import { admins, anyone } from "./access";
import { registry, slugs } from "./registry";
import { fieldsFrom, tabsFrom, type Overrides } from "./schema";
import { revalidateContent } from "./revalidate";

type E = { label: string; defaults: Record<string, unknown>; tabs?: Record<string, string>; overrides?: Overrides; flat?: boolean };

export const globals: GlobalConfig[] = slugs.map((slug) => {
  const e = registry[slug] as E;
  return {
    slug,
    label: e.label,
    admin: { group: slug === "website" || slug === "bilder" || slug === "termine" || slug === "rechtliches" ? "Allgemein" : "Seiten" },
    access: { read: anyone, update: admins },
    hooks: { afterChange: [revalidateContent] },
    fields: e.flat
      ? fieldsFrom(e.defaults, "", e.overrides ?? {})
      : [{ type: "tabs", tabs: tabsFrom(e.defaults, e.tabs ?? {}, e.overrides ?? {}) }],
  };
});
