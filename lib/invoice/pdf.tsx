import { Defs, Document, Font, Image, LinearGradient, Page, Rect, Stop, StyleSheet, Svg, Text, View, renderToBuffer } from "@react-pdf/renderer";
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
  vatRate: number;
  bank: { holder: string; name: string; iban: string; bic: string; reference: string };
  note: string;
  closing: string;
  look: { from: string; to: string; dark: string; brand: string; heading: { family: string; data: ArrayBuffer }; body: { family: string; data: ArrayBuffer; bold: ArrayBuffer } };
  logo: Buffer;
  qr: Buffer | null;
};

const registered = new Set<string>();
function register(family: string, fonts: { data: ArrayBuffer; fontWeight: number }[]) {
  if (registered.has(family)) return;
  Font.register({ family, fonts: fonts.map((f) => ({ src: `data:font/ttf;base64,${Buffer.from(f.data).toString("base64")}`, fontWeight: f.fontWeight })) });
  registered.add(family);
}

const MUTED = "#5b6f6a";
const RULE = "#bfd0c9";

/** A4 invoice in the website's look: teal → dark green top bar, logo + brand, DIN-like address block, table, VAT, bank + GiroCode. */
export async function renderInvoicePdf(d: InvoicePdf): Promise<Buffer> {
  const heading = `${d.look.heading.family} (Rechnung)`;
  const body = `${d.look.body.family} (Rechnung)`;
  register(heading, [{ data: d.look.heading.data, fontWeight: 400 }]);
  register(body, [{ data: d.look.body.data, fontWeight: 400 }, { data: d.look.body.bold, fontWeight: 600 }]);
  const { gross, net, vat } = totals(d.lines, d.vatRate);
  const ink = d.look.dark;
  const s = StyleSheet.create({
    page: { paddingTop: 0, paddingBottom: 70, paddingHorizontal: 56, fontFamily: body, fontSize: 9.5, lineHeight: 1.5, color: ink },
    small: { fontSize: 8, color: MUTED },
    bold: { fontWeight: 600 },
    th: { fontSize: 8, fontWeight: 600, color: MUTED, textTransform: "uppercase", letterSpacing: 0.6 },
    row: { flexDirection: "row", paddingVertical: 7, borderBottomWidth: 0.6, borderBottomColor: RULE },
    num: { textAlign: "right" },
  });
  const col = { pos: 26, qty: 44, unit: 78, sum: 78 };
  const sum = (label: string, value: string, strong = false) => (
    <View style={{ flexDirection: "row", justifyContent: "flex-end", paddingVertical: strong ? 6 : 2 }}>
      <Text style={[{ width: 170 }, strong ? s.bold : {}]}>{label}</Text>
      <Text style={[{ width: col.sum }, s.num, strong ? s.bold : {}]}>{value}</Text>
    </View>
  );

  const doc = (
    <Document title={`Rechnung ${d.number}`} author={d.sender.lines[0] ?? d.look.brand} language="de">
      <Page size="A4" style={s.page}>
        {/* top bar like the e-mails: teal → dark green (595.28 pt = A4 width) */}
        <Svg fixed width={595.28} height={6} style={{ marginHorizontal: -56 }}>
          <Defs>
            <LinearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor={d.look.from} />
              <Stop offset="1" stopColor={d.look.to} />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="595.28" height="6" fill="url(#bar)" />
        </Svg>

        {/* Logo + brand, sender */}
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 30 }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image draws into the PDF, no alt prop */}
            <Image src={{ data: d.logo, format: "png" }} style={{ width: 40, height: 34, marginRight: 10 }} />
            <Text style={{ fontFamily: heading, fontSize: 17, color: ink }}>{d.look.brand}</Text>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            {d.sender.lines.map((l, i) => (
              <Text key={i} style={[s.small, i === 0 ? { color: ink, fontWeight: 600 } : {}]}>{l}</Text>
            ))}
          </View>
        </View>

        {/* Address block + invoice data */}
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 38 }}>
          <View style={{ width: 300 }}>
            <Text style={[s.small, { fontSize: 7, marginBottom: 6, textDecoration: "underline" }]}>{d.sender.lines.join(" · ")}</Text>
            <Text>{d.recipient.name}</Text>
            {d.recipient.lines.map((l, i) => (
              <Text key={i}>{l}</Text>
            ))}
          </View>
          <View style={{ width: 170 }}>
            {[
              ["Rechnungsnr.", d.number],
              ["Rechnungsdatum", deDate(d.date)],
              ["Leistungsdatum", d.serviceDate || deDate(d.date)],
            ].map(([k, v]) => (
              <View key={k} style={{ flexDirection: "row", justifyContent: "space-between" }}>
                <Text style={s.small}>{k}</Text>
                <Text>{v}</Text>
              </View>
            ))}
          </View>
        </View>

        <Text style={{ fontFamily: heading, fontSize: 24, marginTop: 40, marginBottom: 16 }}>Rechnung</Text>

        {/* Items */}
        <View style={[s.row, { borderBottomColor: ink }]}>
          <Text style={[s.th, { width: col.pos }]}>Pos.</Text>
          <Text style={[s.th, { flex: 1 }]}>Leistung</Text>
          <Text style={[s.th, s.num, { width: col.qty }]}>Menge</Text>
          <Text style={[s.th, s.num, { width: col.unit }]}>Einzelpreis</Text>
          <Text style={[s.th, s.num, { width: col.sum }]}>Betrag</Text>
        </View>
        {d.lines.map((l, i) => (
          <View key={i} style={s.row} wrap={false}>
            <Text style={{ width: col.pos }}>{i + 1}</Text>
            <Text style={{ flex: 1, paddingRight: 12 }}>{l.beschreibung}</Text>
            <Text style={[s.num, { width: col.qty }]}>{String(l.menge).replace(".", ",")}</Text>
            <Text style={[s.num, { width: col.unit }]}>{eur(Math.round(l.preis * 100))}</Text>
            <Text style={[s.num, { width: col.sum }]}>{eur(Math.round(l.menge * l.preis * 100))}</Text>
          </View>
        ))}

        <View style={{ marginTop: 8 }} wrap={false}>
          {d.vatRate > 0 && sum("Nettobetrag", eur(net))}
          {d.vatRate > 0 && sum(`zzgl. MwSt. ${percent(d.vatRate)}`, eur(vat))}
          <View style={{ borderTopWidth: 0.8, borderTopColor: ink, marginLeft: 260, marginTop: 4 }} />
          {sum("Gesamtbetrag", eur(gross), true)}
        </View>

        {d.note ? <Text style={[s.small, { marginTop: 10 }]}>{d.note}</Text> : null}

        {/* Payment */}
        <View wrap={false} style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 26, padding: 14, backgroundColor: "#f4f8f6", borderRadius: 6 }}>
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

        {d.closing ? <Text style={{ marginTop: 24 }}>{d.closing}</Text> : null}

        {/* Footer */}
        <View fixed style={{ position: "absolute", bottom: 28, left: 56, right: 56, borderTopWidth: 0.6, borderTopColor: RULE, paddingTop: 8, flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={[s.small, { fontSize: 7.5, flex: 1, paddingRight: 16 }]}>
            {[d.look.brand, d.sender.phone && `Tel. ${d.sender.phone}`, d.sender.email, d.sender.web].filter(Boolean).join(" · ")}
          </Text>
          <Text style={[s.small, { fontSize: 7.5 }]}>{d.sender.taxId ? `Steuernr.: ${d.sender.taxId}` : ""}</Text>
        </View>
      </Page>
    </Document>
  );
  return renderToBuffer(doc);
}
