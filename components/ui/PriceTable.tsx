import NextLink from "next/link";
import Reveal from "./Reveal";

export type PriceRow = {
  name: string;
  note?: string;
  price: string;
  duration: string;
  sessions?: string;
  /** Service id from lib/schedule.ts: adds a "Buchen" link into the booking form. */
  book?: string;
};

/** Template treatments table: big serif names, price / duration / sessions columns. Stacks on mobile. */
export default function PriceTable({ rows, caption }: { rows: PriceRow[]; caption: string }) {
  return (
    <Reveal className="mt-10">
      <table className="w-full text-left">
        <caption className="sr-only">{caption}</caption>
        <thead className="hidden text-xs font-semibold uppercase tracking-[0.15em] text-base-content/60 md:table-header-group">
          <tr className="border-b border-base-300">
            <th className="pb-3 font-semibold">Leistung</th>
            <th className="pb-3 font-semibold">Preis</th>
            <th className="pb-3 font-semibold">Dauer</th>
            <th className="pb-3 font-semibold">Sitzungen</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name} className="grid grid-cols-2 gap-x-6 gap-y-1 border-b border-base-300 py-6 md:table-row">
              <th scope="row" className="col-span-2 font-normal md:w-1/2 md:py-6 md:pr-8">
                <span className="block font-display text-3xl leading-tight md:text-4xl">{r.name}</span>
                {r.note && <span className="mt-2 block text-sm text-base-content/65">{r.note}</span>}
                {r.book && (
                  <NextLink
                    href={`/termin-buchen?service=${r.book}#buchen`}
                    aria-label={`${r.name} buchen`}
                    className="link mt-3 inline-block text-sm font-semibold text-primary"
                  >
                    Buchen
                  </NextLink>
                )}
              </th>
              <td className="text-lg tabular-nums md:py-6">{r.price}</td>
              <td className="text-base-content/80 md:py-6">{r.duration}</td>
              <td className="hidden text-base-content/80 md:table-cell md:py-6">{r.sessions ?? "1"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Reveal>
  );
}
