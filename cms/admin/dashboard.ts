import type { DashboardConfig } from "payload";
import { globals } from "../globals";
import { Bookings } from "../collections/Bookings";
import { Users } from "../collections/Users";

// Everything a card can link to, in menu order (pages first). Hidden collections (Mediathek) are left out.
const entries = [
  { value: `collections/${Bookings.slug}`, label: "Terminanfragen", group: "Termine" },
  ...globals.map((g) => ({ value: `globals/${g.slug}`, label: String(g.label), group: String(g.admin?.group) })),
  { value: "collections/social-posts", label: "Social Posts", group: "Social Media" },
  { value: `collections/${Users.slug}`, label: "Benutzer", group: "Verwaltung" },
];

export const dashboard: DashboardConfig = {
  widgets: [
    {
      slug: "link-card",
      label: "Seiten-Karte",
      Component: "/cms/admin/widgets#LinkCard",
      minWidth: "x-small",
      maxWidth: "medium",
      // no `required` here: Payload's widget drawer (experimental) then refuses to save; the widgets handle empty values
      fields: [
        { name: "target", label: "Ziel", type: "select", options: entries.map(({ value, label }) => ({ value, label })) },
        { name: "label", label: "Eigene Beschriftung (optional)", type: "text" },
      ],
    },
    {
      slug: "heading",
      label: "Überschrift",
      Component: "/cms/admin/widgets#Heading",
      minWidth: "full",
      fields: [{ name: "title", label: "Text", type: "text" }],
    },
  ],
  // What a user sees until they rearrange their dashboard (and after "Reset Layout").
  defaultLayout: ["Termine", "Social Media", "Seiten", "Allgemein", "Verwaltung"].flatMap((group) => [
    { widgetSlug: "heading", width: "full" as const, data: { title: group } },
    ...entries.filter((e) => e.group === group).map((e) => ({ widgetSlug: "link-card", width: "x-small" as const, data: { target: e.value } })),
  ]),
};
