import type { GlobalConfig, Payload } from "payload";
import { admins } from "./access";
import { registry } from "./registry";
import { fromCms } from "./schema";
import { EMAIL_INFO, type EmailKey } from "@/lib/content/emails";
import { renderEmail, type MailLook, type MailVars } from "@/lib/email/layout";
import { bookingToken } from "@/lib/email/bookingToken";
import { formatSlot } from "@/lib/schedule";
import { palette } from "@/lib/social/render";

const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/;
const validEmail = (v: unknown) => (!v || EMAIL_RE.test(String(v)) ? true : "Bitte eine gültige E-Mail-Adresse eingeben");

/** Who gets the booking mails. Admin-only: addresses are not public like the page texts. */
export const MailSettings: GlobalConfig = {
  slug: "mail-settings",
  label: "E-Mail-Einstellungen",
  admin: { group: "Termine", description: "Empfänger der E-Mails rund um Terminanfragen. Den Wortlaut änderst du unter „E-Mail-Vorlagen“." },
  access: { read: admins, update: admins },
  fields: [
    { name: "active", label: "E-Mails verschicken", type: "checkbox", defaultValue: false, admin: { description: "Aus = keine E-Mails, Anfragen werden trotzdem gespeichert." } },
    {
      name: "testTo",
      label: "Testmodus: alle E-Mails nur an",
      type: "email",
      validate: validEmail,
      admin: {
        description:
          "Solange hier eine Adresse steht, gehen alle E-Mails (an Personen und an dich) nur an diese Adresse, der eigentliche Empfänger steht im Betreff. Leeren, sobald die Absender-Domain eingerichtet ist und echte E-Mails rausgehen sollen.",
      },
    },
    { name: "adminEmail", label: "Benachrichtigungen an", type: "email", validate: validEmail, admin: { description: "Neue Anfragen, Änderungen und Absagen. Leer = die E-Mail-Adresse der Website." } },
    { name: "bcc", label: "Blindkopie (BCC) an", type: "email", validate: validEmail, admin: { description: "Optional: eine Kopie jeder E-Mail an Personen geht zusätzlich an diese Adresse." } },
  ],
};

export type MailBooking = { id: number | string; name?: string | null; email?: string | null; phone?: string | null; service?: string | null; slot?: string | null };

export const siteUrl = () =>
  (process.env.NEXT_PUBLIC_SERVER_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")).replace(/\/$/, "");

type Content = { emails: typeof registry.emails.defaults; colors: MailColors; brand: string; siteEmail: string };
type MailColors = Pick<MailLook, "from" | "to" | "cta">;

/** Theme colours of the mails (Design page): top bar secondary → primary, button accent. */
export const mailColors = (design: Parameters<typeof palette>[0]): MailColors => {
  const p = palette(design);
  return { from: p.mint, to: p.teal, cta: p.pink };
};

/** Template texts, theme colour and brand as published in the CMS (defaults until first saved). */
async function content(payload: Payload): Promise<Content> {
  const load = async <S extends "emails" | "design" | "website">(slug: S) => {
    const doc = await payload.findGlobal({ slug, depth: 0 }).catch(() => null);
    const defaults = registry[slug].defaults;
    return (doc?.updatedAt ? fromCms(doc, defaults) : defaults) as (typeof registry)[S]["defaults"];
  };
  const [emails, design, website] = await Promise.all([load("emails"), load("design"), load("website")]);
  return { emails, colors: mailColors(design), brand: website.site.brand, siteEmail: website.email.href.replace(/^mailto:/, "") };
}

export const bookingVars = (b: MailBooking, alterTermin = ""): MailVars => ({
  vorname: (b.name ?? "").trim().split(/\s+/)[0] ?? "",
  name: b.name ?? "",
  leistung: b.service || "Termin",
  termin: b.slot ? formatSlot(b.slot) : "Termin nach Absprache",
  alter_termin: alterTermin,
  email: b.email || "–",
  telefon: b.phone || "–",
});

/** Subject, HTML and text of one booking mail; also used by the admin preview (/email-vorschau). */
export function buildMail(c: Content, key: EmailKey, vars: MailVars, booking: Pick<MailBooking, "id">) {
  const info = EMAIL_INFO[key];
  const base = siteUrl();
  const url = { manage: `${base}/termin/${bookingToken(booking.id)}`, rebook: `${base}/termin-buchen`, admin: `${base}/admin/collections/bookings/${booking.id}`, none: undefined }[info.link];
  const defaults = registry.emails.defaults;
  const copy = Object.fromEntries(Object.entries(defaults[key]).map(([f, d]) => [f, (c.emails[key] as Record<string, string | undefined>)[f] ?? d])) as typeof defaults.anfrage;
  const common = { signatur: c.emails.allgemein.signatur ?? defaults.allgemein.signatur, hinweis: c.emails.allgemein.hinweis ?? defaults.allgemein.hinweis };
  const look = { ...c.colors, logoUrl: `${base}/images/logo-brain.png`, siteUrl: base, brand: c.brand };
  return info.to === "kunde"
    ? renderEmail(copy, vars, look, { url, ...common })
    : renderEmail(copy, vars, look, { url, hinweis: "Automatische Benachrichtigung der Website." });
}

export { content as mailContent };

const stamp = () => new Date().toLocaleString("de-DE", { timeZone: "Europe/Berlin", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });

/** Sends one booking mail via Resend; returns a line for the booking's e-mail log. Never throws: the booking is saved either way. */
export async function sendBookingMail(
  payload: Payload,
  key: EmailKey,
  booking: MailBooking,
  alterTermin = "",
  extra: { vars?: MailVars; attachments?: { filename: string; content: string; content_type?: string }[] } = {},
): Promise<string> {
  const info = EMAIL_INFO[key];
  const label = `${stamp()} · ${info.tab}`;
  try {
    const [c, settings] = await Promise.all([content(payload), payload.findGlobal({ slug: "mail-settings", depth: 0 })]);
    if (!settings.active) return `${label}: nicht gesendet (Versand unter E-Mail-Einstellungen ausgeschaltet)`;
    const adminTo = settings.adminEmail || process.env.BOOKING_TO_EMAIL || c.siteEmail;
    const to = info.to === "kunde" ? booking.email : adminTo;
    if (!to) return `${label}: nicht gesendet (keine E-Mail-Adresse)`;
    const { RESEND_API_KEY, BOOKING_FROM_EMAIL } = process.env;
    if (!RESEND_API_KEY || !BOOKING_FROM_EMAIL) return `${label}: nicht gesendet (Versand nicht eingerichtet)`;
    const mail = buildMail(c, key, { ...bookingVars(booking, alterTermin), ...extra.vars }, booking);
    const test = settings.testTo;
    const bcc = !test && info.to === "kunde" && settings.bcc && settings.bcc !== to ? [settings.bcc] : undefined;
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: BOOKING_FROM_EMAIL,
        to: [test || to],
        bcc,
        reply_to: info.to === "kunde" ? adminTo : booking.email || undefined,
        subject: test ? `[Test → ${to}] ${mail.subject}` : mail.subject,
        html: mail.html,
        text: mail.text,
        attachments: extra.attachments,
      }),
      signal: AbortSignal.timeout(15_000),
    });
    // don't log bodies: personal data
    if (!res.ok) {
      payload.logger.error(`booking mail ${key} failed: ${res.status}`);
      return `${label}: Versand fehlgeschlagen (${res.status})`;
    }
    return `${label} → ${to}${test ? ` (Testmodus: an ${test})` : ""}`;
  } catch (e) {
    payload.logger.error(e, `booking mail ${key} failed`);
    return `${label}: Versand fehlgeschlagen`;
  }
}
