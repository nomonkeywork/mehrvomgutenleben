"use client";
import { Suspense, use, useState, type FormEvent } from "react";
import { browser } from "react-dom";
import { useSearchParams } from "next/navigation";
import NextLink from "next/link";
import type { Link } from "@/lib/content";
import type { booking } from "@/lib/content/termin-buchen";
import { calendarDays, formatSlot, serviceById, type Block, type CalDay, type Hours, type Service } from "@/lib/schedule";
import SlotGrid from "./SlotGrid";

type Props = { copy: typeof booking; emailLink: Link; phoneLink: Link; services: Service[]; hours: Hours; blocks: Block[] };

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; code: string };

/** Slot grid + request form (template visit#book). Renders in the browser only: slots depend on today's date. */
export default function BookingForm(props: Props) {
  return (
    <Suspense fallback={<p className="mt-12 min-h-[28rem] text-base-content/60">{props.copy.loading}</p>}>
      <BookingFromUrl {...props} />
    </Suspense>
  );
}

function BookingFromUrl(props: Props) {
  use(browser("Wunschtermine hängen vom heutigen Datum ab."));
  const params = useSearchParams();
  const service = serviceById(params.get("service") ?? "", props.services)?.id ?? "kennenlernen";
  // Remount when a service card / the hero picker changes the query, so the form starts from it.
  return <Form key={params.toString()} {...props} initialService={service} initialSlot={params.get("slot") ?? ""} />;
}

function Form({ copy, emailLink, phoneLink, services, hours, blocks, initialService, initialSlot }: Props & { initialService: string; initialSlot: string }) {
  const [days] = useState<CalDay[]>(() => calendarDays(new Date(), hours, blocks));
  const offered = (id: string) => days.some((d) => d.slots.some((s) => s.id === id && s.state === "free"));
  const [serviceId, setServiceId] = useState(initialService);
  const [slot, setSlot] = useState(offered(initialSlot) ? initialSlot : "");
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const service = serviceById(serviceId, services)!;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (service.needsSlot && !slot) {
      setStatus({ state: "error", code: "slot_missing" });
      document.getElementById("slot-picker")?.focus();
      return;
    }
    const f = new FormData(e.currentTarget);
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"), email: f.get("email"), phone: f.get("phone"), website: f.get("website"),
          service: serviceId, slot: service.needsSlot ? slot : "", consent: f.get("consent") === "on",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      setStatus(data.ok ? { state: "sent" } : { state: "error", code: data.error ?? "send_failed" });
    } catch {
      setStatus({ state: "error", code: "network" });
    }
  }

  if (status.state === "sent") {
    return (
      <div role="status" className="mt-12 rounded-box bg-base-100 p-8 shadow-sm md:p-12">
        <h3 className="text-3xl">{copy.sentTitle}</h3>
        <p className="mt-4 max-w-2xl text-lg text-base-content/75">{copy.sentText}</p>
        {service.needsSlot && <p className="mt-6 font-medium">{formatSlot(slot)} · {service.title}</p>}
      </div>
    );
  }

  const errorText = status.state === "error" ? (copy.errors[status.code as keyof typeof copy.errors] ?? copy.errors.send_failed) : "";
  const offline = status.state === "error" && ["not_configured", "send_failed", "network", "too_many"].includes(status.code);
  const mailto = `${emailLink.href}?subject=${encodeURIComponent(`Terminanfrage: ${service.title}`)}&body=${encodeURIComponent(
    service.needsSlot && slot ? `Wunschtermin: ${formatSlot(slot)}\n\n` : "",
  )}`;

  return (
    <form onSubmit={submit} className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
      <div>
        {service.needsSlot ? (
          <SlotGrid copy={copy} days={days} slot={slot} onChange={setSlot} />
        ) : (
          <div className="rounded-box bg-base-100 p-8">
            <p className="text-lg font-semibold">{service.title}</p>
            <p className="mt-3 text-base-content/75">{copy.noSlotNeeded}</p>
          </div>
        )}
      </div>

      <div className="space-y-5">
        <label className="block">
          <span className="font-semibold">{copy.fields.service}</span>
          <select name="service" value={serviceId} onChange={(e) => setServiceId(e.target.value)} className="select mt-2 w-full">
            {(["privat", "unternehmen"] as const).map((g) => (
              <optgroup key={g} label={copy.groups[g]}>
                {services.filter((s) => s.group === g).map((s) => (
                  <option key={s.id} value={s.id}>{s.title}{s.price ? ` · ${s.price}` : ""}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="font-semibold">{copy.fields.name}</span>
          <input name="name" required maxLength={100} autoComplete="name" className="input mt-2 w-full" />
        </label>
        <label className="block">
          <span className="font-semibold">{copy.fields.email}</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" className="input mt-2 w-full" />
        </label>
        <label className="block">
          <span className="font-semibold">{copy.fields.phone}</span> <span className="text-sm text-base-content/60">{copy.optional}</span>
          <input name="phone" type="tel" maxLength={40} autoComplete="tel" className="input mt-2 w-full" />
        </label>
        {/* Honeypot for bots; hidden from people and assistive tech. */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <label className="flex items-start gap-3">
          <input name="consent" type="checkbox" required className="checkbox checkbox-sm mt-0.5" />
          <span className="text-sm leading-relaxed">
            {copy.consent} <NextLink href="/datenschutz" className="link">{copy.privacyLink}</NextLink>
          </span>
        </label>
        <button type="submit" disabled={status.state === "sending"} className="btn btn-accent btn-lg w-full rounded-(--radius-button)">
          {status.state === "sending" ? copy.sending : copy.submit}
        </button>
        <p className="text-sm text-base-content/60">{copy.confirmNote}</p>
        <div aria-live="assertive">
          {errorText && (
            <p className="rounded-field border border-error/40 bg-error/10 p-4 text-sm">
              {errorText}
              {offline && (
                <>
                  {" "}
                  <a href={mailto} className="link font-semibold">{emailLink.label}</a> · <a href={phoneLink.href} className="link font-semibold tabular-nums">{phoneLink.label}</a>
                </>
              )}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
