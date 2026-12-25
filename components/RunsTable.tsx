/** The benchmark in three lines: what was run, how many episodes, what came out. */
export function RunsTable() {
  return (
    <table className="data runs">
      <caption className="vh">Benchmark runs and their success rates, in simulation</caption>
      <thead>
        <tr>
          <th scope="col">Run, in simulation</th>
          <th scope="col" className="n">
            Episodes
          </th>
          <th scope="col" className="n">
            Success
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>First full run (raw output not kept)</td>
          <td className="n">1,077</td>
          <td className="n">under 1%</td>
        </tr>
        <tr>
          <td>After more fixes and a retrained walking policy</td>
          <td className="n">1,077</td>
          <td className="n">18.3%</td>
        </tr>
        <tr>
          <td>One setup, run twice</td>
          <td className="n">300 + 300</td>
          <td className="n">15.0%, 16.0%</td>
        </tr>
      </tbody>
    </table>
  );
}
