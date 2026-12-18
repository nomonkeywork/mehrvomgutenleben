import type { Field, GlobalConfig } from "payload";
import { admins, anyone } from "./access";
import { registry, slugs } from "./registry";
import { fieldsFrom, tabsFrom, type Overrides } from "./schema";
import { revalidateContent } from "./revalidate";
import { previewUrl } from "./preview";

type E = { label: string; description: string; path: string; defaults: Record<string, unknown>; tabs?: Record<string, string>; overrides?: Overrides; flat?: boolean };

// display only (no column): calendar subscription link below the Sprechzeiten
const calendarFeed: Field = { name: "kalenderAbo", type: "ui", admin: { components: { Field: "/cms/admin/CalendarFeed#CalendarFeed" } } };

const GENERAL = new Set(["website", "design", "bilder", "termine", "rechtliches"]);

// Pages first: that is what gets edited most (also the order in the menu and on the dashboard).
export const globals: GlobalConfig[] = [...slugs.filter((s) => !GENERAL.has(s)), ...slugs.filter((s) => GENERAL.has(s))].map((slug) => {
  const e = registry[slug] as E;
  return {
    slug,
    label: e.label,
    admin: {
      description: e.description,
      // Sprechzeiten sit next to the Terminanfragen (collection), so bookings are managed in one place
      group: slug === "termine" ? "Termine" : GENERAL.has(slug) ? "Allgemein" : "Seiten",
      // side-by-side preview of the page this content appears on; drafts autosave into it
      livePreview: { url: () => previewUrl(e.path) },
      preview: () => previewUrl(e.path),
    },
    versions: { max: 50, drafts: { autosave: { interval: 800 } } },
    access: { read: anyone, update: admins },
    hooks: { afterChange: [revalidateContent] },
    fields: [
      ...(e.flat ? fieldsFrom(e.defaults, "", e.overrides ?? {}) : [{ type: "tabs", tabs: tabsFrom(e.defaults, e.tabs ?? {}, e.overrides ?? {}) } as const]),
      ...(slug === "termine" ? [calendarFeed] : []),
    ],
  };
});
