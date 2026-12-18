import { getContent } from "@/cms/content";
import { bookingVars, buildMail } from "@/cms/mail";
import { EMAIL_INFO, type EmailKey } from "@/lib/content/emails";
import { toHex } from "@/lib/social/color";

// Live preview of a booking e-mail with sample data (admin → Termine → E-Mail-Vorlagen). In draft mode it shows the
// unsaved wording; it reloads after every (auto)save of the template.
const sample = { id: 0, name: "Eva Beispiel", email: "eva@example.com", phone: "0170 1234567", service: "Kostenloses Erstgespräch", slot: "2027-01-12T10:00" };

const RELOAD = `<script>(function(){var p=window.opener||window.parent;if(p&&p!==window)p.postMessage({type:"payload-live-preview",ready:true},location.origin);addEventListener("message",function(e){if(e.origin===location.origin&&e.data&&e.data.type==="payload-document-event")location.reload()})})()</script>`;

export async function GET(_: Request, { params }: { params: Promise<{ key: string }> }) {
  const key = (await params).key;
  if (!(key in EMAIL_INFO)) return new Response("Unbekannte Vorlage", { status: 404 });
  const [emails, design, website] = await Promise.all([getContent("emails"), getContent("design"), getContent("website")]);
  const mail = buildMail(
    { emails, color: toHex(design.colors.primary) ?? "#2a7570", brand: website.site.brand, siteEmail: "" },
    key as EmailKey,
    { ...bookingVars(sample, "Montag, 11.01.2027, 09:00 Uhr"), rechnungsnummer: "2027-001", betrag: "225,00 €", faellig: "26.01.2027" },
    sample,
  );
  const head = `<div style="font:13px/1.5 -apple-system,Segoe UI,Helvetica,Arial,sans-serif;background:#133b38;color:#f4f8f6;padding:10px 16px;"><strong>Betreff:</strong> ${mail.subject.replace(/</g, "&lt;")}</div>`;
  return new Response(mail.html.replace(/<body([^>]*)>/, `<body$1>${head}`).replace("</body>", `${RELOAD}</body>`), {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" },
  });
}
