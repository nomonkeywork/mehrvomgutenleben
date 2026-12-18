import type { ReactNode } from "react";
import type { LegalSection } from "@/lib/content/legal";

/** Legal pages. `lines`: "1. …" lines become h2, "a) …" lines h3, the rest paragraphs (Datenschutz).
 *  `sections`: titled blocks in two columns (Impressum). */
export default function LegalText({ title, lines, sections }: { title: string; lines?: string[]; sections?: LegalSection[] }) {
  return (
    <main className="bg-base-100">
      <article className={`mx-auto px-6 pb-20 pt-36 md:pb-28 md:pt-44 ${sections ? "max-w-5xl" : "max-w-3xl"}`}>
        <h1 className="text-5xl tracking-tight md:text-6xl">{title}</h1>
        {sections && (
          <div className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {sections.map((s, i) => (
              <section key={i} className="border-t border-base-300 pt-6">
                <h2 className="text-2xl text-base-content [overflow-wrap:anywhere]">
                  {/* long compounds like "Verbraucherstreitbeilegung/Universalschlichtungsstelle" may wrap after the slash */}
                  {s.title.split("/").map((part, j) => (j ? <span key={j}>/<wbr />{part}</span> : part))}
                </h2>
                <div className="mt-4 space-y-1 leading-relaxed text-base-content/85">
                  {s.lines.map((l, j) =>
                    l.endsWith(":") ? (
                      <p key={j} className={`text-xs font-semibold uppercase tracking-[0.15em] text-primary ${j ? "pt-4" : ""}`}>{l.slice(0, -1)}</p>
                    ) : (
                      <p key={j} className="break-words">{linkify(l)}</p>
                    ),
                  )}
                </div>
              </section>
            ))}
          </div>
        )}
        {lines && (
          <div className="mt-12 space-y-3 leading-relaxed text-base-content/85">
            {lines.map((l, i) =>
              /^\d+\.\s/.test(l) ? (
                <h2 key={i} className="pt-8 text-2xl text-base-content">{l}</h2>
              ) : /^[a-z]\)\s/.test(l) ? (
                <h3 key={i} className="pt-4 text-xl text-base-content">{l}</h3>
              ) : (
                <p key={i} className="break-words">{l}</p>
              ),
            )}
          </div>
        )}
      </article>
    </main>
  );
}

const LINK_RE = /(https?:\/\/\S+|[^\s@:]+@[^\s@]+\.[a-z]{2,}|(?<=Telefon:\s*)[+\d][\d\s/()-]{5,}\d)/gi;

/** URLs, e-mail addresses and the number after "Telefon:" become links. */
function linkify(text: string): ReactNode[] {
  return text.split(LINK_RE).map((part, i) => {
    if (i % 2 === 0) return part;
    const href = part.startsWith("http") ? part : part.includes("@") ? `mailto:${part}` : `tel:${part.replace(/[^\d+]/g, "")}`;
    return <a key={i} href={href} className="link link-hover text-primary" {...(part.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{part}</a>;
  });
}
