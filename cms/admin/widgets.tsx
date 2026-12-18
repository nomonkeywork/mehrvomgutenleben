import type { WidgetServerProps } from "payload";

// Dashboard widgets: one card per page plus section headings, so editors can drag, add and remove them in
// "Dashboard bearbeiten" (layout saved per user). The default arrangement is built in cms/admin/dashboard.ts.

const text = (v: unknown) => (typeof v === "string" ? v : "");

export async function LinkCard({ req, permissions, widgetData }: WidgetServerProps) {
  const { target = "", label = "" } = (widgetData ?? {}) as { target?: string; label?: string };
  const [kind, slug] = target.split("/");
  const { collections, globals, routes } = req.payload.config;
  const entity = kind === "globals" ? globals.find((g) => g.slug === slug) : kind === "collections" ? collections.find((c) => c.slug === slug) : undefined;
  const canRead = kind === "globals" ? permissions?.globals?.[slug]?.read : permissions?.collections?.[slug]?.read;
  if (!entity || !canRead) return <div className="card" style={{ height: "100%" }}>Ziel fehlt: im Modus „Dashboard bearbeiten“ eine Seite wählen.</div>;
  const title = label || text("labels" in entity ? entity.labels.plural : entity.label);
  const open = slug === "bookings" ? (await req.payload.count({ collection: "bookings", where: { status: { equals: "angefragt" } }, req })).totalDocs : 0;
  return (
    <a href={`${routes.admin}/${kind}/${slug}`} className="card card--has-onclick" style={{ display: "flex", flexDirection: "column", gap: 6, height: "100%", textDecoration: "none", color: "inherit" }}>
      <h3 className="card__title">{title}{open > 0 && <span className="pill pill--style-warning" style={{ marginLeft: 8 }}>{open} offen</span>}</h3>
      <p style={{ margin: 0, fontSize: 13, lineHeight: 1.4, color: "var(--theme-elevation-500)" }}>{text(entity.admin?.description)}</p>
    </a>
  );
}

export async function Heading({ widgetData }: WidgetServerProps) {
  return <h2 style={{ margin: "12px 0 0" }}>{text((widgetData as { title?: string } | undefined)?.title)}</h2>;
}
