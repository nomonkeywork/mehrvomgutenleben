import Link from "next/link";
import type { WidgetServerProps } from "payload";
import { Chevron } from "./Chevron";

// Dashboard widgets (layout saved per user, "Dashboard bearbeiten"). The default arrangement is in cms/admin/dashboard.ts:
// one "Bereich" list per menu group. LinkCard and Heading stay for layouts saved before that.

const text = (v: unknown) => (typeof v === "string" ? v : "");

type Item = { href: string; title: string; description: string; slug: string };

function Row({ item, badge }: { item: Item; badge?: number }) {
  return (
    <Link
      prefetch={false}
      href={item.href}
      className="tw:list-row tw:items-center tw:gap-3 tw:rounded-field tw:px-3 tw:py-2.5 tw:text-inherit tw:no-underline tw:transition-colors tw:duration-150 tw:hover:bg-base-200 tw:focus-visible:bg-base-200 tw:focus-visible:outline-2 tw:focus-visible:outline-offset-2 tw:focus-visible:outline-primary"
    >
      <span className="tw:list-col-grow tw:min-w-0">
        <span className="tw:flex tw:items-center tw:gap-2 tw:text-base tw:font-semibold">
          {item.title}
          {badge ? <span className="tw:badge tw:badge-warning tw:badge-sm tw:text-xs tw:font-semibold tw:tabular-nums">{badge} offen</span> : null}
        </span>
        {item.description && <span className="tw:mt-0.5 tw:line-clamp-2 tw:max-w-[75ch] tw:text-sm tw:text-base-content/70">{item.description}</span>}
      </span>
      <Chevron />
    </Link>
  );
}

const openRequests = async (req: WidgetServerProps["req"]) =>
  (await req.payload.count({ collection: "bookings", where: { status: { equals: "angefragt" } }, req })).totalDocs;

/** Every page of one menu group, in menu order. */
export async function Area({ req, permissions, widgetData }: WidgetServerProps) {
  const group = text((widgetData as { group?: string } | undefined)?.group);
  const { collections, globals, routes } = req.payload.config;
  const visible = (hidden: unknown) => !(typeof hidden === "function" ? hidden({ user: req.user }) : hidden);
  const items: Item[] = [
    ...collections
      .filter((c) => c.admin?.group === group && visible(c.admin?.hidden) && permissions?.collections?.[c.slug]?.read)
      .map((c) => ({ href: `${routes.admin}/collections/${c.slug}`, title: text(c.labels.plural), description: text(c.admin?.description), slug: c.slug })),
    ...globals
      .filter((g) => g.admin?.group === group && visible(g.admin?.hidden) && permissions?.globals?.[g.slug]?.read)
      .map((g) => ({ href: `${routes.admin}/globals/${g.slug}`, title: text(g.label), description: text(g.admin?.description), slug: g.slug })),
  ];
  const open = items.some((i) => i.slug === "bookings") ? await openRequests(req) : 0;
  return (
    <section data-theme="therapy" className="tw:card tw:h-full tw:border tw:border-base-300 tw:bg-base-100 tw:text-base-content">
      <h2 className="mvgl-title tw:m-0 tw:px-5 tw:pt-5 tw:pb-1 tw:text-xl">{group || "Bereich wählen"}</h2>
      {items.length === 0 ? (
        <p className="tw:m-0 tw:px-5 tw:pb-5 tw:text-sm tw:text-base-content/70">Im Modus „Dashboard bearbeiten“ einen Bereich wählen.</p>
      ) : (
        <ul className="tw:list tw:m-0 tw:list-none tw:px-2 tw:pb-2">
          {items.map((item) => (
            <li key={item.href}>
              <Row item={item} badge={item.slug === "bookings" ? open : undefined} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export async function LinkCard({ req, permissions, widgetData }: WidgetServerProps) {
  const { target = "", label = "" } = (widgetData ?? {}) as { target?: string; label?: string };
  const [kind, slug] = target.split("/");
  const { collections, globals, routes } = req.payload.config;
  const entity = kind === "globals" ? globals.find((g) => g.slug === slug) : kind === "collections" ? collections.find((c) => c.slug === slug) : undefined;
  const canRead = kind === "globals" ? permissions?.globals?.[slug]?.read : permissions?.collections?.[slug]?.read;
  const box = "tw:card tw:h-full tw:border tw:border-base-300 tw:bg-base-100 tw:p-1 tw:text-base-content";
  if (!entity || !canRead)
    return (
      <div data-theme="therapy" className={`${box} tw:p-4 tw:text-sm`}>
        Ziel fehlt: im Modus „Dashboard bearbeiten“ eine Seite wählen.
      </div>
    );
  const item = { href: `${routes.admin}/${kind}/${slug}`, title: label || text("labels" in entity ? entity.labels.plural : entity.label), description: text(entity.admin?.description), slug };
  return (
    <div data-theme="therapy" className={box}>
      <Row item={item} badge={slug === "bookings" ? await openRequests(req) : undefined} />
    </div>
  );
}

export async function Heading({ widgetData }: WidgetServerProps) {
  return (
    <h2 className="mvgl-title" style={{ margin: "12px 0 0", fontSize: 26 }}>
      {text((widgetData as { title?: string } | undefined)?.title)}
    </h2>
  );
}
