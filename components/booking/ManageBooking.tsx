"use client";
import { useState } from "react";
import NextLink from "next/link";
import type { Link } from "@/lib/content";
import type { booking as bookingCopy } from "@/lib/content/termin-buchen";
import { calendarDays, formatSlot, type Block, type CalDay, type Hours } from "@/lib/schedule";
import SlotGrid from "./SlotGrid";

type Props = {
  token: string;
  booking: { service: string; slot: string; status: string; past: boolean };
  copy: typeof bookingCopy;
  hours: Hours;
  blocks: Block[];
  phoneLink: Link;
  emailLink: Link;
};

const STATUS: Record<string, string> = {
  angefragt: "Angefragt, noch nicht bestätigt",
  bestaetigt: "Bestätigt",
  abgelehnt: "Abgesagt",
  storniert: "Von dir abgesagt",
};
const ERRORS: Record<string, string> = {
  slot: "Dieser Termin ist leider nicht mehr frei. Bitte wähle einen anderen.",
  past: "Der Termin liegt in der Vergangenheit.",
  closed: "Dieser Termin ist bereits abgesagt.",
};

/** Change (pick another time, goes back to "angefragt") or cancel a booking from the link in the e-mail. */
export default function ManageBooking({ token, booking, copy, hours, blocks, phoneLink, emailLink }: Props) {
  const [mode, setMode] = useState<"view" | "change">("view");
  const [days, setDays] = useState<CalDay[]>([]);
  const [slot, setSlot] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<"" | "change" | "cancel">("");
  const [error, setError] = useState("");
  const open = (booking.status === "angefragt" || booking.status === "bestaetigt") && !booking.past;

  async function send(action: "change" | "cancel") {
    if (action === "cancel" && !confirm("Termin wirklich absagen?")) return;
    if (action === "change" && slot === booking.slot) return setError("Das ist dein bisheriger Termin. Bitte wähle eine andere Zeit.");
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/booking/${token}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, slot }) });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (data.ok) setDone(action);
      else setError(ERRORS[data.error ?? ""] ?? "Das hat leider nicht geklappt. Bitte versuch es noch einmal oder melde dich direkt.");
    } catch {
      setError("Keine Verbindung. Bitte versuch es noch einmal.");
    }
    setBusy(false);
  }

  if (done) {
    return (
      <div role="status" className="max-w-2xl rounded-box bg-base-100 p-8 shadow-sm md:p-12">
        <h2 className="text-3xl">{done === "cancel" ? "Dein Termin ist abgesagt." : "Dein Änderungswunsch ist angekommen."}</h2>
        <p className="mt-4 text-lg text-base-content/75">
          {done === "cancel" ? "Du bekommst gleich eine Bestätigung per E-Mail." : `Neuer Wunschtermin: ${formatSlot(slot)}. Ich prüfe ihn und bestätige ihn dir per E-Mail.`}
        </p>
        <NextLink href="/termin-buchen" className="btn btn-outline mt-8 rounded-(--radius-button)">{done === "cancel" ? "Neuen Termin anfragen" : "Zur Terminbuchung"}</NextLink>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <dl className="grid max-w-2xl gap-x-8 gap-y-3 rounded-box bg-base-100 p-8 shadow-sm sm:grid-cols-[auto_1fr] md:p-10">
        <dt className="font-semibold">Leistung</dt>
        <dd>{booking.service || "–"}</dd>
        <dt className="font-semibold">Termin</dt>
        <dd>{booking.slot ? formatSlot(booking.slot) : "nach Absprache"}</dd>
        <dt className="font-semibold">Status</dt>
        <dd>{STATUS[booking.status] ?? booking.status}</dd>
      </dl>

      {!open ? (
        <p className="max-w-2xl text-lg text-base-content/75">
          {booking.past ? "Dieser Termin liegt in der Vergangenheit." : "Diese Anfrage ist abgeschlossen."}{" "}
          <NextLink href="/termin-buchen" className="link font-semibold">Neuen Termin anfragen</NextLink>
        </p>
      ) : mode === "view" ? (
        <div className="flex flex-wrap gap-4">
          {booking.slot && (
            <button type="button" className="btn btn-accent btn-lg rounded-(--radius-button)" onClick={() => { setDays(calendarDays(new Date(), hours, blocks)); setMode("change"); }}>
              Anderen Termin wählen
            </button>
          )}
          <button type="button" disabled={busy} className="btn btn-outline btn-lg rounded-(--radius-button)" onClick={() => send("cancel")}>
            {busy ? "Bitte warten …" : "Termin absagen"}
          </button>
        </div>
      ) : (
        <div>
          <SlotGrid copy={copy} days={days} slot={slot} onChange={setSlot} />
          <div className="mt-8 flex flex-wrap gap-4">
            <button type="button" disabled={!slot || busy} className="btn btn-accent btn-lg rounded-(--radius-button)" onClick={() => send("change")}>
              {busy ? "Bitte warten …" : "Neuen Termin anfragen"}
            </button>
            <button type="button" className="btn btn-ghost btn-lg rounded-(--radius-button)" onClick={() => setMode("view")}>Abbrechen</button>
          </div>
          <p className="mt-4 text-sm text-base-content/60">Der neue Termin ist eine Anfrage: Ich bestätige ihn dir per E-Mail.</p>
        </div>
      )}

      <div aria-live="assertive">{error && <p className="max-w-2xl rounded-field border border-error/40 bg-error/10 p-4 text-sm">{error}</p>}</div>

      <p className="text-sm text-base-content/60">
        Fragen? <a href={emailLink.href} className="link">{emailLink.label}</a> · <a href={phoneLink.href} className="link tabular-nums">{phoneLink.label}</a>
      </p>
    </div>
  );
}
