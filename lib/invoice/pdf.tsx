import { Document, Font, Image, Page, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
import { Fragment } from "react";
import { deDate, eur, percent, totals, type InvoiceLine } from "./calc";

// No automatic hyphenation: names, IBANs and German compounds must not be split.
Font.registerHyphenationCallback((word) => [word]);

export type InvoicePdf = {
  number: string;
  date: string;
  serviceDate: string;
  dueDate: string;
  sender: { lines: string[]; taxId: string; phone: string; email: string; web: string };
  recipient: { name: string; lines: string[] };
  lines: InvoiceLine[];
  bank: { holder: string; name: string; iban: string; bic: string; reference: string };
  note: string;
  closing: string;
  font: { regular: ArrayBuffer; bold: ArrayBuffer };
  logo: Buffer;
  qr: Buffer | null;
};

const FAMILY = "Josefin Sans (Rechnung)";
let registered = false;
function register(font: InvoicePdf["font"]) {
  if (registered) return;
  const src = (data: ArrayBuffer) => `data:font/ttf;base64,${Buffer.from(data).toString("base64")}`;
  Font.register({ family: FAMILY, fonts: [{ src: src(font.regular), fontWeight: 400 }, { src: src(font.bold), fontWeight: 600 }] });
  registered = true;
}

// Measured from Meike's letterhead (Word template + Briefbogen_Word.jpg, A4 at 300 dpi; 1 mm = 2.835 pt).
const MM = 2.835;
const INK = "#000000";
const MUTED = "#5b6f6a";
const RULE = "#bfd0c9";
const PINK = "#d9117e"; // footer separators in the Word template
const MARK = "#e6007d"; // punch mark on the letterhead
const LOGO = { width: 123.6, height: 71 }; // logo-letterhead.png 515 × 296 px at 300 dpi

/** A4 invoice laid out like the letterhead: centred logo, address window, right-aligned dates, centred footer with pink separators. */
export async function renderInvoicePdf(d: InvoicePdf): Promise<Buffer> {
  register(d.font);
  const { gross, net, vat, vats } = totals(d.lines);
  // a VAT column only when positions have different rates; otherwise the totals say it
  const mixed = new Set(d.lines.map((l) => l.mwst)).size > 1;
  const s = StyleSheet.create({
    page: { paddingTop: 40, paddingBottom: 100, paddingHorizontal: 25 * MM, fontFamily: FAMILY, fontSize: 10, lineHeight: 1.45, color: INK },
    small: { fontSize: 8.5, color: MUTED },
    bold: { fontWeight: 600 },
    th: { fontSize: 8, fontWeight: 600, color: MUTED, textTransform: "uppercase", letterSpacing: 0.8 },
    row: { flexDirection: "row", paddingVertical: 7, borderBottomWidth: 0.6, borderBottomColor: RULE },
    num: { textAlign: "right" },
  });
  const col = { pos: 26, qty: 44, unit: 78, vat: 44, sum: 78 };
  const sum = (label: string, value: string, strong = false) => (
    <View style={{ flexDirection: "row", justifyContent: "flex-end", paddingVertical: strong ? 6 : 2 }}>
      <Text style={[{ width: 170 }, strong ? s.bold : {}]}>{label}</Text>
      <Text style={[{ width: col.sum }, s.num, strong ? s.bold : {}]}>{value}</Text>
    </View>
  );
  // one footer line, parts separated by a pink "|" like the letterhead
  const piped = (parts: string[]) =>
    parts.filter(Boolean).map((p, i) => (
      <Fragment key={i}>
        {i > 0 ? <Text style={{ color: PINK }}>{"  |  "}</Text> : null}
        {p}
      </Fragment>
    ));
  // Absender: name and title first, street and town last (the Impressum format)
  const who = d.sender.lines.slice(0, -2).join(", ");
  const where = d.sender.lines.slice(-2);

  const doc = (
    <Document title={`Rechnung ${d.number}`} author={d.sender.lines[0] ?? ""} language="de">
      <Page size="A4" style={s.page}>
        {/* punch mark at the left edge */}
        <View fixed style={{ position: "absolute", left: 0, top: 142.3 * MM, width: 8 * MM, height: 1, backgroundColor: MARK }} />

        {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image draws into the PDF, no alt prop */}
        <Image src={{ data: d.logo, format: "png" }} style={{ ...LOGO, alignSelf: "center" }} />

        {/* address window: 50.8 mm from the top, like the Word template */}
        <View style={{ marginTop: 50.8 * MM - 40 - LOGO.height, height: 72, fontSize: 9 }}>
          <Text>{d.recipient.name}</Text>
          {d.recipient.lines.map((l, i) => (
            <Text key={i}>{l}</Text>
          ))}
        </View>

        {/* where the letter has its date */}
        <View style={{ alignItems: "flex-end", marginTop: 52 }}>
          <Text>Rechnungsdatum: {deDate(d.date)}</Text>
          <Text>Leistungsdatum: {d.serviceDate || deDate(d.date)}</Text>
        </View>

        {/* the letter's "Betr." line */}
        <Text style={{ fontSize: 13, fontWeight: 600, marginTop: 24, marginBottom: 14 }}>Rechnung Nr. {d.number}</Text>

        {/* Items */}
        <View style={[s.row, { borderBottomColor: INK }]}>
          <Text style={[s.th, { width: col.pos }]}>Pos.</Text>
          <Text style={[s.th, { flex: 1 }]}>Leistung</Text>
          <Text style={[s.th, s.num, { width: col.qty }]}>Menge</Text>
          <Text style={[s.th, s.num, { width: col.unit }]}>Einzelpreis</Text>
          {mixed ? <Text style={[s.th, s.num, { width: col.vat }]}>MwSt.</Text> : null}
          <Text style={[s.th, s.num, { width: col.sum }]}>Betrag</Text>
        </View>
        {d.lines.map((l, i) => (
          <View key={i} style={s.row} wrap={false}>
            <Text style={{ width: col.pos }}>{i + 1}</Text>
            <Text style={{ flex: 1, paddingRight: 12 }}>{l.beschreibung}</Text>
            <Text style={[s.num, { width: col.qty }]}>{String(l.menge).replace(".", ",")}</Text>
            <Text style={[s.num, { width: col.unit }]}>{eur(Math.round(l.preis * 100))}</Text>
            {mixed ? <Text style={[s.num, { width: col.vat }]}>{percent(l.mwst)}</Text> : null}
            <Text style={[s.num, { width: col.sum }]}>{eur(Math.round(l.menge * l.preis * 100))}</Text>
          </View>
        ))}

        <View style={{ marginTop: 8 }} wrap={false}>
          {vat > 0 && sum("Nettobetrag", eur(net))}
          {vats.map((v) => <Fragment key={v.rate}>{sum(`zzgl. MwSt. ${percent(v.rate)}`, eur(v.vat))}</Fragment>)}
          <View style={{ borderTopWidth: 0.8, borderTopColor: INK, marginLeft: 220, marginTop: 4 }} />
          {sum("Gesamtbetrag", eur(gross), true)}
        </View>

        {d.note ? <Text style={[s.small, { marginTop: 10 }]}>{d.note}</Text> : null}

        {/* Payment */}
        <View wrap={false} style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 22, padding: 14, backgroundColor: "#f4f8f6", borderRadius: 6 }}>
          <View style={{ flex: 1, paddingRight: 16 }}>
            <Text style={s.bold}>Bitte überweise den Betrag bis zum {deDate(d.dueDate)}.</Text>
            {d.bank.iban ? (
              <View style={{ marginTop: 6 }}>
                <Text>Kontoinhaber: {d.bank.holder}</Text>
                {d.bank.name ? <Text>Bank: {d.bank.name}</Text> : null}
                <Text>IBAN: {d.bank.iban}</Text>
                {d.bank.bic ? <Text>BIC: {d.bank.bic}</Text> : null}
                <Text>Verwendungszweck: {d.bank.reference}</Text>
              </View>
            ) : (
              <Text style={{ marginTop: 6 }}>Verwendungszweck: {d.bank.reference}</Text>
            )}
          </View>
          {d.qr ? (
            <View style={{ alignItems: "center" }}>
              {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image draws into the PDF, no alt prop */}
              <Image src={{ data: d.qr, format: "png" }} style={{ width: 82, height: 82 }} />
              <Text style={[s.small, { fontSize: 7 }]}>GiroCode: mit der Banking-App scannen</Text>
            </View>
          ) : null}
        </View>

        {d.closing ? <Text style={{ marginTop: 22 }}>{d.closing}</Text> : null}

        {/* Footer: centred, 270 mm from the top like the Word template */}
        <View fixed style={{ position: "absolute", top: 270.2 * MM, left: 25 * MM, right: 25 * MM, alignItems: "center", fontSize: 9, lineHeight: 1.6 }}>
          {who ? <Text style={{ fontSize: 10 }}>{who}</Text> : null}
          <Text>{piped([...where, d.sender.phone && `Tel.: ${d.sender.phone}`])}</Text>
          <Text>{piped([d.sender.email, d.sender.web, d.sender.taxId && `Steuernr.: ${d.sender.taxId}`])}</Text>
        </View>
      </Page>
    </Document>
  );
  return renderToBuffer(doc);
}
