import type { WidgetServerProps } from "payload";

// Dashboard cards like Payload's own, but pages first and with the description of each entry.
const ORDER = ["Seiten", "Allgemein", "Verwaltung"];

export async function Dashboard({ req, permissions }: WidgetServerProps) {
  const { collections, globals, routes } = req.payload.config;
  const entries = [
    ...globals.filter((g) => permissions?.globals?.[g.slug]?.read).map((g) => ({ ...g, label: g.label, href: `/globals/${g.slug}` })),
    ...collections.filter((c) => !c.admin.hidden && permissions?.collections?.[c.slug]?.read).map((c) => ({ ...c, label: c.labels.plural, href: `/collections/${c.slug}` })),
  ];
  const text = (v: unknown) => (typeof v === "string" ? v : "");
  return (
    <div className="collections">
      <div className="collections__wrap">
        {ORDER.map((group) => {
          const items = entries.filter((e) => e.admin.group === group);
          if (!items.length) return null;
          return (
            <div key={group} className="collections__group">
              <h2 className="collections__label">{group}</h2>
              <ul className="collections__card-list">
                {items.map((e) => (
                  <li key={e.slug}>
                    <a href={routes.admin + e.href} className="card card--has-onclick" style={{ display: "flex", flexDirection: "column", gap: 6, height: "100%", textDecoration: "none", color: "inherit" }}>
                      <h3 className="card__title">{text(e.label)}</h3>
                      <p style={{ margin: 0, fontSize: 13, lineHeight: 1.4, color: "var(--theme-elevation-500)" }}>{text(e.admin.description)}</p>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
