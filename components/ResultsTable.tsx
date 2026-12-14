import type { ResultRow } from "@/lib/types";
import { WhereTag } from "@/components/WhereTag";

/**
 * Results as a datasheet: what was measured, the value, the conditions it
 * holds under, and the record that backs it. Rows stack on small screens.
 */
export function ResultsTable({ rows, caption }: { rows: ResultRow[]; caption?: string }) {
  return (
    <div className="card overflow-hidden">
      <table className="w-full border-collapse text-left">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead className="hidden border-b border-line md:table-header-group">
          <tr>
            <th scope="col" className="label w-[27%] px-5 py-3 font-normal">
              Result
            </th>
            <th scope="col" className="label w-[19%] px-5 py-3 font-normal">
              Value
            </th>
            <th scope="col" className="label px-5 py-3 font-normal">
              Conditions and record
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.label}
              className="block border-b border-line px-5 py-4 last:border-b-0 md:table-row md:p-0"
            >
              <th
                scope="row"
                className="block text-sm font-medium text-fg md:table-cell md:px-5 md:py-4 md:align-top"
              >
                {row.label}
              </th>
              <td className="block pt-1 md:table-cell md:px-5 md:py-4 md:align-top">
                <span className="num block text-xl font-medium text-fg md:whitespace-nowrap md:text-lg">
                  {row.value}
                </span>
                <WhereTag where={row.where} className="mt-1.5" />
              </td>
              <td className="block pt-2 text-sm leading-relaxed text-muted md:table-cell md:px-5 md:py-4 md:align-top">
                {row.detail}
                {row.source ? (
                  <>
                    {" "}
                    <a href={row.source.href} className="link whitespace-nowrap">
                      {row.source.label}
                    </a>
                  </>
                ) : null}
                {row.source2 ? (
                  <>
                    {" · "}
                    <a href={row.source2.href} className="link whitespace-nowrap">
                      {row.source2.label}
                    </a>
                  </>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
