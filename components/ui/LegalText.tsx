/** Plain legal text: "1. …" lines become h2, "a) …" lines h3, the rest paragraphs. */
export default function LegalText({ title, lines }: { title: string; lines: string[] }) {
  return (
    <main className="bg-base-100">
      <article className="mx-auto max-w-3xl px-6 pb-20 pt-36 md:pb-28 md:pt-44">
        <h1 className="text-5xl tracking-tight md:text-6xl">{title}</h1>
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
      </article>
    </main>
  );
}
