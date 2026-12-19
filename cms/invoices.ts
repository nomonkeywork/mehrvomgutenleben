import fs from "node:fs";
import path from "node:path";
import QRCode from "qrcode";
import { type CollectionBeforeChangeHook, type CollectionBeforeValidateHook, type CollectionConfig, type Endpoint, type GlobalConfig, type PayloadRequest } from "payload";
import { admins, isAdmin } from "./access";
import { registry } from "./registry";
import { fromCms } from "./schema";
import { sendBookingMail, siteUrl } from "./mail";
import { deDate, eur, fillVars, girocodePayload, nextNumber, parsePrice, totals, VAT_RATES, type InvoiceLine } from "@/lib/invoice/calc";
import { renderInvoicePdf } from "@/lib/invoice/pdf";
import { loadFont } from "@/lib/social/render";
import { services as defaultServices, type Service } from "@/lib/schedule";

type U = { roles?: string[] | null } | null | undefined;
const deny = () => Response.json({ error: "Nicht angemeldet" }, { status: 401 });
const param = (req: PayloadRequest, k: string) => String((req.routeParams as Record<string, unknown> | undefined)?.[k] ?? "");
const IBAN_RE = /^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/;

type Settings = {
  absender?: string | null;
  steuernummer?: string | null;
  mwst?: number | null;
  hinweis?: string | null;
  zahlungsziel?: number | null;
  abschluss?: string | null;
  iban?: string | null;
  bic?: string | null;
  kontoinhaber?: string | null;
  bank?: string | null;
  verwendungszweck?: string | null;
};
const settingsOf = (req: PayloadRequest) => req.payload.findGlobal({ slug: "invoice-settings", depth: 0, req, overrideAccess: true }) as Promise<Settings>;
const lines = (s?: string | null) => (s ?? "").split("\n").map((l) => l.trim()).filter(Boolean);

/** Bank details, tax data and wording for all invoices (screens like the sy admin's "Rechnung" and "Bankdaten"). */
export const InvoiceSettings: GlobalConfig = {
  slug: "invoice-settings",
  label: "Rechnungseinstellungen",
  // in "Termine" right below E-Mail-Einstellungen (menu order = order in payload.config globals)
  admin: {
    group: "Termine",
    description: "Angaben für alle Rechnungen. Leere Felder erscheinen nicht auf der Rechnung.",
    components: { elements: { beforeDocumentControls: ["/cms/admin/InvoiceTools#SampleInvoiceButton"] } },
  },
  access: { read: admins, update: admins },
  endpoints: [
    {
      // "Beispielrechnung ansehen": the saved settings on a made-up invoice with the first two paid services
      path: "/beispiel.pdf",
      method: "get",
      handler: async (req) => {
        if (!isAdmin(req.user as U)) return deny();
        const s = await settingsOf(req);
        const paid = (await currentServices(req)).filter((x) => (parsePrice(x.price) ?? 0) > 0).slice(0, 2);
        const { pdf, filename } = await invoicePdf(req, {
          number: "Muster",
          recipientName: "Max Mustermann",
          recipientAddress: "Musterstraße 1\n12345 Musterstadt",
          items: paid.map((x) => ({ beschreibung: x.title, menge: 1, preis: parsePrice(x.price) ?? 0, mwst: vatOf(s) })),
        });
        return pdfResponse(pdf, filename);
      },
    },
    {
      // GiroCode without amount (recipient, IBAN, BIC): for printed material; invoices carry their own with amount
      path: "/girocode.png",
      method: "get",
      handler: async (req) => {
        if (!isAdmin(req.user as U)) return deny();
        const s = await settingsOf(req);
        if (!s.iban) return Response.json({ error: "Noch keine IBAN" }, { status: 404 });
        const png = await QRCode.toBuffer(girocodePayload({ name: s.kontoinhaber || lines(s.absender)[0] || "", iban: s.iban, bic: s.bic ?? "" }), { errorCorrectionLevel: "M", margin: 2, width: 480 });
        return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png", "Cache-Control": "private, no-store", "Content-Disposition": 'inline; filename="girocode.png"' } });
      },
    },
  ],
  fields: [
    {
      name: "absender",
      label: "Absender (Name und Anschrift, eine Zeile pro Angabe)",
      type: "textarea",
      defaultValue: "Meike Schumann\nHeilpraktikerin für Psychotherapie\nKnibbeshof 7\n30900 Wedemark", // from the Impressum
      admin: { rows: 4 },
    },
    {
      type: "row",
      fields: [
        { name: "steuernummer", label: "Steuernummer / USt-IdNr.", type: "text", defaultValue: "16/142/22085", admin: { width: "60%" } },
        {
          name: "mwst",
          label: "MwSt. in %",
          type: "number",
          defaultValue: 19,
          min: 0,
          max: 100,
          admin: { width: "40%", description: "Vorschlag für neue Positionen (19, 7 oder 0), pro Position änderbar. 0 = ohne MwSt., dann unten den Hinweis eintragen." },
        },
      ],
    },
    { name: "hinweis", label: "Hinweis auf der Rechnung", type: "textarea", admin: { rows: 2, description: "Zum Beispiel: „Umsatzsteuerfrei gemäß § 4 Nr. 14 a UStG.“ oder Kleinunternehmerregelung (§ 19 UStG)." } },
    {
      type: "row",
      fields: [
        { name: "zahlungsziel", label: "Zahlungsziel in Tagen", type: "number", defaultValue: 14, min: 0, max: 120, admin: { width: "40%" } },
        { name: "abschluss", label: "Abschluss", type: "textarea", defaultValue: "Vielen Dank für dein Vertrauen.\nHerzliche Grüße, Meike Schumann", admin: { width: "60%", rows: 2 } },
      ],
    },
    {
      type: "collapsible",
      label: "Bankdaten",
      admin: { description: "Gehen auf die Rechnung (mit GiroCode inkl. Betrag) und in die Rechnungs-E-Mail." },
      fields: [
        {
          type: "row",
          fields: [
            {
              name: "iban",
              label: "IBAN",
              type: "text",
              admin: { width: "60%" },
              validate: (v: unknown) => (!v || IBAN_RE.test(String(v).replace(/\s+/g, "").toUpperCase()) ? true : "Bitte eine gültige IBAN eingeben"),
            },
            { name: "bic", label: "BIC", type: "text", admin: { width: "40%" } },
          ],
        },
        {
          type: "row",
          fields: [
            { name: "kontoinhaber", label: "Kontoinhaber", type: "text", admin: { width: "60%" } },
            { name: "bank", label: "Bank", type: "text", admin: { width: "40%" } },
          ],
        },
        {
          name: "verwendungszweck",
          label: "Verwendungszweck",
          type: "text",
          defaultValue: "Rechnung {rechnungsnummer}",
          admin: { description: "Platzhalter: {rechnungsnummer} (z. B. 2026-001), {name} (Empfänger der Rechnung)." },
        },
        { name: "girocode", type: "ui", admin: { components: { Field: "/cms/admin/InvoiceTools#GiroCodePreview" } } },
      ],
    },
  ],
};

/** Services as currently set under Leistungen & Sprechzeiten (for prices and titles of new positions). */
async function currentServices(req: PayloadRequest): Promise<Service[]> {
  const doc = await req.payload.findGlobal({ slug: "termine", depth: 0, req }).catch(() => null);
  return doc?.updatedAt ? (fromCms(doc, registry.termine.defaults).services as Service[]) : defaultServices;
}

type Item = { leistung?: string | null; beschreibung?: string | null; menge?: number | null; preis?: number | null; mwst?: string | null };
type Inv = {
  id?: number | string;
  number?: string | null;
  date?: string | null;
  booking?: number | string | { id: number | string } | null;
  recipientName?: string | null;
  recipientAddress?: string | null;
  recipientEmail?: string | null;
  leistungsdatum?: string | null;
  items?: Item[] | null;
  verlauf?: string | null;
  sentAt?: string | null;
};
const bookingId = (b: Inv["booking"]) => (b && typeof b === "object" ? b.id : b) ?? null;
const invLines = (inv: Inv): InvoiceLine[] => (inv.items ?? []).map((i) => ({ beschreibung: i.beschreibung ?? "", menge: Number(i.menge) || 0, preis: Number(i.preis) || 0, mwst: Number(i.mwst) || 0 }));
/** VAT of new positions: Rechnungseinstellungen → MwSt., if it is one of the options, else 19 %. */
const vatOf = (s: Settings) => String(VAT_RATES.includes(s.mwst ?? 19) ? (s.mwst ?? 19) : 19);

/** Defaults, data from the linked booking and prices of the chosen services; runs before validation so "required" sees them. */
const prefill: CollectionBeforeValidateHook = async ({ data = {}, originalDoc, operation, req }) => {
  const d = { ...(originalDoc as Inv), ...(data as Inv) };
  if (operation === "create") data.date ??= new Date().toISOString();
  const vat = vatOf(await settingsOf(req));
  const services = await currentServices(req);
  const bid = bookingId(d.booking);
  if (bid && !d.recipientName) {
    const b = await req.payload.findByID({ collection: "bookings", id: bid, depth: 0, req, disableErrors: true });
    if (b) {
      data.recipientName = b.name;
      data.recipientEmail ||= b.email;
      if (!d.leistungsdatum && b.slot) data.leistungsdatum = deDate(b.slot.slice(0, 10));
      if (!d.items?.length) {
        const svc = services.find((x) => x.title === b.service);
        data.items = [{ leistung: svc?.id, beschreibung: b.service ?? "", menge: 1, preis: parsePrice(svc?.price) ?? 0, mwst: vat }];
      }
    }
  }
  if (Array.isArray(data.items))
    data.items = (data.items as Item[]).map((row) => {
      const svc = row.leistung ? services.find((x) => x.id === row.leistung) : undefined;
      const r = { ...row, mwst: row.mwst || vat };
      return svc ? { ...r, beschreibung: r.beschreibung || svc.title, preis: r.preis ?? parsePrice(svc.price) ?? 0 } : r;
    });
  return data;
};

const numberAndTotal: CollectionBeforeChangeHook = async ({ data, originalDoc, operation, req }) => {
  if (operation === "create" && !data.number) {
    const year = new Date(data.date ?? Date.now()).getFullYear();
    const { docs } = await req.payload.find({ collection: "invoices", where: { number: { like: `${year}-` } }, select: { number: true }, limit: 10000, depth: 0, req, overrideAccess: true });
    data.number = nextNumber(year, docs.map((x) => String(x.number ?? "")));
  }
  const d = { ...(originalDoc as Inv), ...(data as Inv) };
  data.betrag = totals(invLines(d)).gross / 100;
  data.title = [d.number, d.recipientName].filter(Boolean).join(" · ");
  return data;
};

/** The PDF of one invoice, laid out like Meike's letterhead (Word template): logo, Josefin Sans, centred footer. */
async function invoicePdf(req: PayloadRequest, inv: Inv) {
  const [s, website, regular, bold] = await Promise.all([
    settingsOf(req),
    req.payload.findGlobal({ slug: "website", depth: 0, req }).then((doc) => (doc?.updatedAt ? fromCms(doc, registry.website.defaults) : registry.website.defaults)),
    loadFont("Josefin Sans", 400),
    loadFont("Josefin Sans", 600),
  ]);
  const { gross } = totals(invLines(inv));
  const date = inv.date ?? new Date().toISOString();
  const due = new Date(new Date(date).getTime() + (s.zahlungsziel ?? 14) * 86_400_000).toISOString();
  const reference = fillVars(s.verwendungszweck || "Rechnung {rechnungsnummer}", { rechnungsnummer: inv.number ?? "", name: inv.recipientName ?? "" });
  const senderLines = lines(s.absender);
  const iban = (s.iban ?? "").replace(/\s+/g, "").toUpperCase();
  const qr = iban
    ? await QRCode.toBuffer(girocodePayload({ name: s.kontoinhaber || senderLines[0] || "", iban, bic: s.bic ?? "", amountCents: gross, reference }), { errorCorrectionLevel: "M", margin: 1, width: 320 })
    : null;
  const pdf = await renderInvoicePdf({
    number: inv.number ?? "",
    date,
    serviceDate: inv.leistungsdatum ?? "",
    dueDate: due,
    sender: {
      lines: senderLines,
      taxId: s.steuernummer ?? "",
      phone: website.phone.label,
      email: website.email.href.replace(/^mailto:/, ""),
      web: siteUrl().replace(/^https?:\/\//, ""),
    },
    recipient: { name: inv.recipientName ?? "", lines: lines(inv.recipientAddress) },
    lines: invLines(inv),
    bank: { holder: s.kontoinhaber || senderLines[0] || "", name: s.bank ?? "", iban: iban.replace(/(.{4})/g, "$1 ").trim(), bic: s.bic ?? "", reference },
    note: s.hinweis ?? "",
    closing: s.abschluss ?? "",
    font: { regular, bold },
    logo: fs.readFileSync(path.join(process.cwd(), "public/images/logo-letterhead.png")),
    qr,
  });
  return { pdf, gross, due, filename: `Rechnung-${inv.number}.pdf` };
}

const pdfResponse = (pdf: Buffer, filename: string) =>
  new Response(new Uint8Array(pdf), { headers: { "Content-Type": "application/pdf", "Content-Disposition": `inline; filename="${filename}"`, "Cache-Control": "private, no-store" } });

const getInvoice = (req: PayloadRequest) => req.payload.findByID({ collection: "invoices", id: param(req, "id"), depth: 0, req, overrideAccess: true }) as Promise<Inv>;

const endpoints: Endpoint[] = [
  {
    path: "/:id/pdf",
    method: "get",
    handler: async (req) => {
      if (!isAdmin(req.user as U)) return deny();
      const { pdf, filename } = await invoicePdf(req, await getInvoice(req));
      return pdfResponse(pdf, filename);
    },
  },
  {
    path: "/:id/send",
    method: "post",
    handler: async (req) => {
      if (!isAdmin(req.user as U)) return deny();
      const inv = await getInvoice(req);
      if (!inv.recipientEmail) return Response.json({ error: "Bitte zuerst eine E-Mail-Adresse beim Empfänger eintragen und speichern." }, { status: 400 });
      const { pdf, gross, due, filename } = await invoicePdf(req, inv);
      const line = await sendBookingMail(
        req.payload,
        "rechnung",
        { id: bookingId(inv.booking) ?? 0, name: inv.recipientName, email: inv.recipientEmail },
        "",
        { vars: { rechnungsnummer: inv.number ?? "", betrag: eur(gross), faellig: deDate(due) }, attachments: [{ filename, content: pdf.toString("base64"), content_type: "application/pdf" }] },
      );
      const ok = !/nicht gesendet|fehlgeschlagen/.test(line);
      await req.payload.update({
        collection: "invoices",
        id: inv.id!,
        data: { verlauf: [inv.verlauf, line].filter(Boolean).join("\n"), ...(ok ? { sentAt: new Date().toISOString() } : {}) },
        req,
        overrideAccess: true,
      });
      return ok ? Response.json({ ok: true, line }) : Response.json({ error: line }, { status: 502 });
    },
  },
  {
    // "Rechnung erstellen" in a booking's sidebar
    path: "/from-booking/:bookingId",
    method: "post",
    handler: async (req) => {
      if (!isAdmin(req.user as U)) return deny();
      const doc = await req.payload.create({ collection: "invoices", data: { booking: Number(param(req, "bookingId")) || param(req, "bookingId") }, req, overrideAccess: true });
      return Response.json({ id: doc.id });
    },
  },
];

/** Invoices as PDF (layout like the e-mails), sent by e-mail with the PDF attached. */
export const Invoices: CollectionConfig = {
  slug: "invoices",
  labels: { singular: "Rechnung", plural: "Rechnungen" },
  defaultSort: "-createdAt",
  admin: {
    group: "Rechnungen",
    useAsTitle: "title",
    defaultColumns: ["number", "recipientName", "betrag", "status", "date"],
    listSearchableFields: ["number", "recipientName", "recipientEmail"],
    description: "Rechnungen als PDF. Am schnellsten über eine Terminanfrage → „Rechnung erstellen“. Absender, MwSt. und Bankdaten: Termine → „Rechnungseinstellungen“.",
  },
  access: { read: admins, create: admins, update: admins, delete: admins },
  endpoints,
  hooks: { beforeValidate: [prefill], beforeChange: [numberAndTotal] },
  fields: [
    {
      type: "row",
      fields: [
        { name: "number", label: "Rechnungsnummer", type: "text", unique: true, index: true, admin: { readOnly: true, width: "33%", description: "Wird beim ersten Speichern vergeben." } },
        { name: "date", label: "Rechnungsdatum", type: "date", admin: { width: "33%", date: { pickerAppearance: "dayOnly", displayFormat: "dd.MM.yyyy" } } },
        { name: "leistungsdatum", label: "Leistungsdatum / -zeitraum", type: "text", admin: { width: "33%", description: "z. B. 21.12.2026 oder 01.–31.12.2026. Leer = Rechnungsdatum." } },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "recipientName", label: "Empfänger", type: "text", required: true, admin: { width: "50%" } },
        { name: "recipientEmail", label: "E-Mail", type: "email", admin: { width: "50%", description: "Hierhin geht „Per E-Mail senden“." } },
      ],
    },
    { name: "recipientAddress", label: "Anschrift (eine Zeile pro Angabe)", type: "textarea", admin: { rows: 3 } },
    {
      name: "items",
      label: "Positionen",
      labels: { singular: "Position", plural: "Positionen" },
      type: "array",
      minRows: 1,
      fields: [
        {
          type: "row",
          fields: [
            {
              name: "leistung",
              label: "Leistung",
              type: "select",
              options: defaultServices.filter((s) => parsePrice(s.price)).map((s) => ({ label: `${s.title} · ${s.price}`, value: s.id })),
              admin: { width: "40%", description: "Füllt Beschreibung und Preis beim Speichern, wenn sie leer sind." },
            },
            { name: "beschreibung", label: "Beschreibung", type: "text", admin: { width: "60%" } },
          ],
        },
        {
          type: "row",
          fields: [
            { name: "menge", label: "Menge", type: "number", defaultValue: 1, min: 0, admin: { width: "20%" } },
            { name: "preis", label: "Einzelpreis (€, netto)", type: "number", min: 0, admin: { width: "30%", step: 0.01 } },
            {
              name: "mwst",
              label: "MwSt.",
              type: "select",
              options: VAT_RATES.map((r) => ({ label: `${r} %`, value: String(r) })),
              defaultValue: async ({ req }) => vatOf(await settingsOf(req)),
              admin: { width: "20%", isClearable: false },
            },
            // live gross of the row (Menge × Einzelpreis + MwSt.)
            { name: "brutto", type: "ui", admin: { width: "30%", components: { Field: "/cms/admin/InvoiceTools#LineGross" } } },
          ],
        },
      ],
    },
    // sidebar
    {
      name: "status",
      label: "Status",
      type: "select",
      required: true,
      defaultValue: "offen",
      options: [
        { label: "Offen", value: "offen" },
        { label: "Bezahlt", value: "bezahlt" },
        { label: "Storniert", value: "storniert" },
      ],
      admin: { position: "sidebar" },
    },
    { name: "paidOn", label: "Bezahlt am", type: "date", admin: { position: "sidebar", condition: (d) => d?.status === "bezahlt", date: { pickerAppearance: "dayOnly", displayFormat: "dd.MM.yyyy" } } },
    { name: "betrag", label: "Gesamtbetrag (€)", type: "number", admin: { position: "sidebar", readOnly: true } },
    { name: "tools", type: "ui", admin: { position: "sidebar", components: { Field: "/cms/admin/InvoiceTools#InvoiceTools" } } },
    { name: "booking", label: "Terminanfrage", type: "relationship", relationTo: "bookings", admin: { position: "sidebar", description: "Optional: übernimmt Name, E-Mail, Termin und Leistung." } },
    { name: "sentAt", label: "Zuletzt verschickt", type: "date", access: { update: () => false }, admin: { position: "sidebar", readOnly: true, condition: (d) => Boolean(d?.sentAt), date: { displayFormat: "dd.MM.yyyy HH:mm" } } },
    { name: "verlauf", label: "E-Mail-Verlauf", type: "textarea", access: { create: () => false, update: () => false }, admin: { readOnly: true, rows: 4, condition: (d) => Boolean(d?.verlauf) } },
    { name: "title", type: "text", admin: { hidden: true } },
  ],
};

