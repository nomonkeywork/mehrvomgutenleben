// HTML + plain-text e-mail from an editable template (lib/content/emails.ts): table layout and inline styles,
// so it looks the same in Gmail, Apple Mail and Outlook. Logo, top border from teal to dark green, button in the accent colour.

export type MailCopy = { betreff: string; ueberschrift: string; text: string; button: string };
export type MailVars = Record<string, string>;
export type MailLook = { from: string; to: string; cta: string; logoUrl: string; siteUrl: string; brand: string };

export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const PLACEHOLDER = /\{([a-z_]+)\}/g;
const fill = (s: string, vars: MailVars) => s.replace(PLACEHOLDER, (m, k: string) => vars[k] ?? m);
// "Hallo {vorname}," without a name would read "Hallo ,"
const tidy = (s: string) => s.replace(/[ \t]+,/g, ",");

const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
const SERIF = "Georgia,'Times New Roman',serif";

export function renderEmail(copy: MailCopy, vars: MailVars, look: MailLook, opts: { url?: string; signatur?: string; hinweis: string }) {
  // escape the template text first, then **fett** and line breaks, then the values (escaped too, so input can't add HTML)
  const html = (s: string) =>
    tidy(escapeHtml(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(PLACEHOLDER, (m, k: string) => (k in vars ? escapeHtml(vars[k]) : m))).replace(/\n/g, "<br>");
  const plain = (s: string) => tidy(fill(s.replace(/\*\*(.+?)\*\*/g, "$1"), vars));
  const button = plain(copy.button).trim();
  const url = opts.url ?? "";

  const body = `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(plain(copy.betreff))}</title></head>
<body style="margin:0;padding:0;background:#f4f8f6;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f8f6;padding:32px 16px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #dfeae5;">
<tr><td style="height:6px;line-height:6px;font-size:0;background-color:${look.to};background-image:linear-gradient(90deg,${look.from},${look.to});">&nbsp;</td></tr>
<tr><td style="padding:28px 36px 0;">
<a href="${escapeHtml(look.siteUrl)}" style="text-decoration:none;color:#133b38;">
<table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td style="padding-right:12px;"><img src="${escapeHtml(look.logoUrl)}" width="43" height="36" alt="" style="display:block;border:0;"></td>
<td style="font:400 19px/1.2 ${SERIF};color:#133b38;">${escapeHtml(look.brand)}</td>
</tr></table></a>
</td></tr>
<tr><td style="padding:28px 36px 8px;">
<h1 style="margin:0 0 18px;font:400 26px/1.25 ${SERIF};color:#133b38;">${escapeHtml(plain(copy.ueberschrift))}</h1>
<div style="margin:0;font:400 16px/1.6 ${SANS};color:#133b38;">${html(copy.text)}</div>
</td></tr>
${button && url ? `<tr><td style="padding:20px 36px 8px;">
<table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="border-radius:999px;background:${look.cta};">
<a href="${escapeHtml(url)}" style="display:inline-block;padding:13px 26px;font:600 15px/1 ${SANS};color:#ffffff;text-decoration:none;border-radius:999px;">${escapeHtml(button)}</a>
</td></tr></table>
<p style="margin:14px 0 0;font:400 12px/1.5 ${SANS};color:#5b6f6a;">Oder diesen Link öffnen: <a href="${escapeHtml(url)}" style="color:#5b6f6a;word-break:break-all;">${escapeHtml(url)}</a></p>
</td></tr>` : ""}
${opts.signatur ? `<tr><td style="padding:20px 36px 0;font:400 16px/1.6 ${SANS};color:#133b38;">${html(opts.signatur)}</td></tr>` : ""}
<tr><td style="padding:28px 36px 30px;">
<p style="margin:0;padding-top:18px;border-top:1px solid #dfeae5;font:400 12px/1.6 ${SANS};color:#5b6f6a;">${escapeHtml(look.brand)} · <a href="${escapeHtml(look.siteUrl)}" style="color:#5b6f6a;">${escapeHtml(look.siteUrl.replace(/^https?:\/\//, ""))}</a><br>${html(opts.hinweis)}</p>
</td></tr>
</table>
</td></tr>
</table>
</body></html>`;

  const text = [plain(copy.text), button && url ? `${button}: ${url}` : "", opts.signatur ? plain(opts.signatur) : "", `--\n${look.brand} · ${look.siteUrl}\n${plain(opts.hinweis)}`]
    .filter(Boolean)
    .join("\n\n");
  return { subject: plain(copy.betreff).replace(/[\r\n]+/g, " ").trim(), html: body, text };
}
