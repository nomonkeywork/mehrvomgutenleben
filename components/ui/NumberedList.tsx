import Reveal from "./Reveal";

/** Template bonding list: 01/02/… with hairlines, serif titles. */
export default function NumberedList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <Reveal as="ol" stagger={0.08} className="border-b border-base-300">
      {items.map((it, i) => (
        <li key={it.title} className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-base-300 py-6">
          <span className="pt-1.5 font-mono text-sm text-primary">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3 className="text-2xl leading-snug">{it.title}</h3>
            <p className="mt-2 leading-relaxed text-base-content/70">{it.text}</p>
          </div>
        </li>
      ))}
    </Reveal>
  );
}
