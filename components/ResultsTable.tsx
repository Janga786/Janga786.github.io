import type { ResultRow, Where } from "@/lib/types";

const whereText: Record<Where, string> = {
  hardware: "On real hardware",
  simulation: "In simulation",
  coursework: "Coursework",
  software: "Software check",
};

/** What was measured, the value, the conditions it holds under, and the record behind it. */
export function ResultsTable({ rows, caption }: { rows: ResultRow[]; caption: string }) {
  return (
    <table className="grid-table results">
      <caption className="vh">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">What</th>
          <th scope="col">Result</th>
          <th scope="col">Conditions and record</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label}>
            <th scope="row">{row.label}</th>
            <td>
              <strong>{row.value}</strong>
              <span className={"where " + row.where}>{whereText[row.where]}</span>
            </td>
            <td>
              {row.detail}
              {[row.source, row.source2].map((s) =>
                s ? (
                  <span key={s.href}>
                    {" "}
                    <a href={s.href}>{s.label}</a>.
                  </span>
                ) : null,
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
