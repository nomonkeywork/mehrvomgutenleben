"use client";
import { Button, toast } from "@payloadcms/ui";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Suspense, use, useCallback, useEffect, useState } from "react";
import { browser } from "react-dom";
import { WEEKDAY_SHORT, berlinDate, formatSlot, shortDate, type Block } from "@/lib/schedule";
import { Chevron } from "./Chevron";

// Above the "Terminanfragen" list: open requests to accept/decline, and a week calendar with
// Sprechzeiten (grey = closed), confirmed (green) and requested (amber) appointments, and times blocked in iCloud (striped).

type Booking = { id: number; status: "angefragt" | "bestaetigt" | "abgelehnt" | "storniert"; slot?: string | null; minutes?: number | null; service?: string | null; name?: string; email?: string };
type Termine = { hours?: { start?: string; end?: string }[]; closedDates?: { value?: string }[] };

const toMin = (t?: string) => (t ? Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5)) : NaN);
const addDays = (date: string, n: number) => {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n, 12)).toISOString().slice(0, 10);
};
const mondayOf = (date: string) => addDays(date, -((new Date(`${date}T12:00Z`).getUTCDay() + 6) % 7));
const COLORS = { bestaetigt: "var(--theme-success-500)", angefragt: "var(--mvgl-pending)" } as const;
const STRIPES = "repeating-linear-gradient(135deg, var(--theme-elevation-200) 0 5px, transparent 5px 10px)";
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, { credentials: "include", ...init, headers: { "Content-Type": "application/json" } });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body?.errors?.[0]?.message ?? `Fehler ${res.status}`);
  return body as T;
}
const query = (where: Record<string, string>, extra = "") =>
  `/bookings?depth=0&limit=200${extra}&${Object.entries(where).map(([k, v]) => `where${k}=${encodeURIComponent(v)}`).join("&")}`;

export function BookingCalendar() {
  return (
    <Suspense fallback={null}>
      <Calendar />
    </Suspense>
  );
}

function Calendar() {
  use(browser("Die Woche hängt vom heutigen Datum ab."));
  const router = useRouter();
  const [week, setWeek] = useState(() => mondayOf(berlinDate(new Date())));
  const [termine, setTermine] = useState<Termine>({});
  const [weekDocs, setWeekDocs] = useState<Booking[]>([]);
  const [open, setOpen] = useState<Booking[]>([]);
  const [icloud, setIcloud] = useState<Block[]>([]);
  const [busy, setBusy] = useState<number | null>(null);

  const load = useCallback(async () => {
    try {
      const [t, w, o, ic] = await Promise.all([
        api<Termine>("/globals/termine?depth=0"),
        api<{ docs: Booking[] }>(query({ "[slot][greater_than_equal]": `${week}T00:00`, "[slot][less_than]": `${addDays(week, 7)}T00:00`, "[status][in]": "angefragt,bestaetigt" })),
        api<{ docs: Booking[] }>(query({ "[status][equals]": "angefragt" }, "&sort=slot")),
        // optional extra: without a calendar link (or if iCloud is down) the rest still loads
        api<{ blocks: Block[] }>("/kalender/blockiert").catch(() => ({ blocks: [] })),
      ]);
      setIcloud(ic.blocks);
      setTermine(t);
      setWeekDocs(w.docs);
      setOpen(o.docs);
    } catch (e) {
      toast.error((e as Error).message);
    }
  }, [week]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- data fetch on mount / week change
  useEffect(() => void load(), [load]);

  async function decide(b: Booking, status: Booking["status"]) {
    setBusy(b.id);
    try {
      await api(`/bookings/${b.id}`, { method: "PATCH", body: JSON.stringify({ status }) });
      toast.success(status === "bestaetigt" ? "Termin bestätigt – auf der Website jetzt belegt, Bestätigung per E-Mail verschickt." : "Anfrage abgelehnt – Absage per E-Mail verschickt.");
      await load();
      router.refresh(); // the list below
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(null);
    }
  }

  const days = Array.from({ length: 7 }, (_, i) => addDays(week, i));
  const today = berlinDate(new Date());
  const hoursOf = (date: string) => {
    const h = termine.hours?.[new Date(`${date}T12:00Z`).getUTCDay()];
    const closed = termine.closedDates?.some((c) => c.value === date);
    return !closed && h?.start && h?.end ? [toMin(h.start), toMin(h.end)] : null;
  };
  const ranges = days.map(hoursOf).filter((r): r is number[] => !!r);
  const first = Math.floor(Math.min(8 * 60, ...ranges.map((r) => r[0])) / 60);
  const last = Math.ceil(Math.max(18 * 60, ...ranges.map((r) => r[1])) / 60);
  const rows = Array.from({ length: last - first }, (_, i) => first + i);

  return (
    <div className="gutter--left gutter--right" style={{ display: "grid", gap: 24, marginBottom: 32 }}>
      <section>
        <h3 className="mvgl-title" style={{ margin: "0 0 8px", fontSize: 22 }}>Offene Anfragen ({open.length})</h3>
        {open.length === 0 ? (
          <p style={{ color: "var(--theme-elevation-500)", margin: 0 }}>Keine offenen Anfragen.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8 }}>
            {open.map((b) => (
              <li key={b.id} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, padding: "10px 14px", border: "1px solid var(--theme-elevation-150)", borderRadius: 8, background: "var(--theme-elevation-0)" }}>
                <Link href={`/admin/collections/bookings/${b.id}`} prefetch={false} style={{ flex: "1 1 280px", minWidth: 0, color: "inherit", textDecoration: "none" }}>
                  <span style={{ display: "block", fontSize: 15, fontWeight: 600 }}>{b.name}</span>
                  <span style={{ display: "block", color: "var(--theme-elevation-550)" }}>
                    {[b.slot ? formatSlot(b.slot) : "Termin nach Absprache", b.service, b.email].filter(Boolean).join(" · ")}
                  </span>
                </Link>
                <Button buttonStyle="primary" className="mvgl-btn-teal" size="small" margin={false} disabled={busy === b.id} onClick={() => decide(b, "bestaetigt")}>Annehmen</Button>
                <Button buttonStyle="secondary" size="small" margin={false} disabled={busy === b.id} onClick={() => decide(b, "abgelehnt")}>Ablehnen</Button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <h3 className="mvgl-title" style={{ margin: 0, fontSize: 22 }}>Woche {shortDate(days[0])} – {shortDate(days[6])}</h3>
          <Button buttonStyle="secondary" size="small" margin={false} onClick={() => setWeek(addDays(week, -7))} aria-label="Vorige Woche"><Chevron back className="" /></Button>
          <Button buttonStyle="secondary" size="small" margin={false} onClick={() => setWeek(mondayOf(berlinDate(new Date())))}>Heute</Button>
          <Button buttonStyle="secondary" size="small" margin={false} onClick={() => setWeek(addDays(week, 7))} aria-label="Nächste Woche"><Chevron className="" /></Button>
          <Link href="/admin/globals/termine" prefetch={false} style={{ marginLeft: "auto" }}>Sprechzeiten & geschlossene Tage bearbeiten</Link>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", minWidth: 760, borderCollapse: "collapse", tableLayout: "fixed", fontSize: 13 }}>
            <thead>
              <tr>
                <th style={{ width: 52 }} />
                {days.map((d) => (
                  <th key={d} style={{ textAlign: "left", padding: "4px 6px", fontWeight: 600 }}>
                    <span style={d === today ? { padding: "2px 8px", borderRadius: 9999, background: "var(--mvgl-primary)", color: "#fff" } : undefined}>
                      {WEEKDAY_SHORT[new Date(`${d}T12:00Z`).getUTCDay()]} {shortDate(d)}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((h) => (
                <tr key={h}>
                  <td style={{ verticalAlign: "top", padding: "2px 6px", color: "var(--theme-elevation-500)", fontVariantNumeric: "tabular-nums" }}>{String(h).padStart(2, "0")}:00</td>
                  {days.map((d) => {
                    const r = hoursOf(d);
                    const inHours = r && h * 60 >= r[0] && h * 60 < r[1];
                    const here = weekDocs.filter((b) => b.slot?.startsWith(`${d}T${String(h).padStart(2, "0")}`));
                    const blocked = icloud.filter((b) => b.slot.startsWith(d) && toMin(b.slot.slice(11)) < (h + 1) * 60 && toMin(b.slot.slice(11)) + b.minutes > h * 60);
                    // label once per block: in its first visible hour
                    const labels = blocked.filter((b) => Math.max(Math.floor(toMin(b.slot.slice(11)) / 60), first) === h);
                    const bg = inHours ? undefined : "var(--theme-elevation-100)";
                    return (
                      <td key={d} style={{ verticalAlign: "top", height: 34, padding: 2, border: "1px solid var(--theme-elevation-100)", background: blocked.length ? (bg ? `${STRIPES}, ${bg}` : STRIPES) : bg }}>
                        {labels.map((b) => (
                          <div key={b.slot} title="Im iCloud-Kalender blockiert: auf der Website belegt" style={{ padding: "2px 6px", marginBottom: 2, color: "var(--theme-elevation-800)", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {b.minutes >= 1440 ? "ganztägig" : `${b.slot.slice(11)}–${hhmm(toMin(b.slot.slice(11)) + b.minutes)}`} blockiert
                          </div>
                        ))}
                        {here.map((b) => (
                          <a
                            key={b.id}
                            href={`/admin/collections/bookings/${b.id}`}
                            title={`${b.slot ? formatSlot(b.slot) : ""} · ${b.minutes ?? 60} Min. · ${b.service ?? ""} · ${b.name ?? ""}`}
                            style={{ display: "block", padding: "2px 6px", marginBottom: 2, borderRadius: 3, color: "#fff", background: COLORS[b.status as keyof typeof COLORS], overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", textDecoration: "none" }}
                          >
                            {b.slot?.slice(11)} {b.name}
                          </a>
                        ))}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ display: "flex", flexWrap: "wrap", gap: 16, margin: "8px 0 0", color: "var(--theme-elevation-500)" }}>
          <span><span style={{ display: "inline-block", width: 10, height: 10, marginRight: 6, background: COLORS.bestaetigt }} />bestätigt (auf der Website belegt)</span>
          <span><span style={{ display: "inline-block", width: 10, height: 10, marginRight: 6, background: COLORS.angefragt }} />angefragt (noch frei)</span>
          <span><span style={{ display: "inline-block", width: 10, height: 10, marginRight: 6, background: "var(--theme-elevation-100)" }} />außerhalb der Sprechzeiten</span>
          <span><span style={{ display: "inline-block", width: 10, height: 10, marginRight: 6, background: STRIPES, border: "1px solid var(--theme-elevation-200)" }} />im iCloud-Kalender blockiert (auf der Website belegt)</span>
        </p>
      </section>
    </div>
  );
}
