import type { Metadata } from "next";
import Link from "next/link";
import { mainProjects, smallerProjects, type ProjectRow } from "@/content/project-table";
import { pageMetadata } from "@/lib/seo";

const description =
  "All projects by Jangara Bliss: crack detection for a robot arm, a walking policy and its benchmark, a pretrained vision-language model on a humanoid, control software, firmware and smaller work. What each does, what was measured, and the code.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  ...pageMetadata({ path: "/projects/", title: "Projects | Jangara Bliss", description }),
};

function Table({ rows, caption, results }: { rows: ProjectRow[]; caption: string; results?: boolean }) {
  return (
    <table className={results ? "grid-table work-table" : "grid-table work-table no-results"}>
      <caption className="vh">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Project</th>
          <th scope="col">What it does</th>
          {results ? <th scope="col">Result</th> : null}
          <th scope="col">Code</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name}>
            <th scope="row">
              {row.page ? <Link href={row.page}>{row.name}</Link> : row.name}
              <span className="small">{row.stack}</span>
            </th>
            <td>{row.does}</td>
            {results ? (
              <td>
                {row.results.map(([value, what]) => [
                  <strong key={value}>{value}</strong>,
                  <div key={what} className="small">
                    {what}
                  </div>,
                ])}
              </td>
            ) : null}
            <td>{row.code ? <a href={row.code.href}>{row.code.label}</a> : <span className="small">Not public</span>}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <h1>Projects</h1>
      <p className="lead intro">
        The main projects, with what I measured, and then smaller projects and coursework.
      </p>
      <section className="block" aria-labelledby="main-h">
        <h2 id="main-h" className="vh">
          Main projects
        </h2>
        <Table rows={mainProjects} caption="Main projects" results />
      </section>
      <section className="block" aria-labelledby="smaller-h">
        <h2 id="smaller-h">Smaller projects and coursework</h2>
        <Table rows={smallerProjects} caption="Smaller projects and coursework" />
      </section>
    </>
  );
}
