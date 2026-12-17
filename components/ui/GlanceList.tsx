type Props = { title: string; rows: { label: string; value: string }[] };

/** Template "Most booked" aside: label/price rows between hairlines. */
export default function GlanceList({ title, rows }: Props) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-base-content/60">{title}</p>
      <dl className="mt-4 divide-y divide-base-300 border-y border-base-300">
        {rows.map((r) => (
          <div key={r.label} className="flex items-baseline justify-between gap-6 py-4">
            <dt>{r.label}</dt>
            <dd className="whitespace-nowrap text-lg tabular-nums">{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
