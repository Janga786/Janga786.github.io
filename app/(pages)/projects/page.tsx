import type { Metadata } from "next";
import Link from "next/link";
import { IconArrow } from "@/components/Icons";
import { mainProjects, smallerProjects, type ProjectRow } from "@/content/project-table";
import { pageMetadata } from "@/lib/seo";

const description =
  "All projects by Jangara Bliss: crack detection for a robot arm, a walking policy and its benchmark, a pretrained vision-language model on a humanoid, control software, firmware and smaller work. What each does, what was measured, and the code.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  ...pageMetadata({ path: "/projects/", title: "Projects | Jangara Bliss", description }),
};

function Cards({ rows }: { rows: ProjectRow[] }) {
  return (
    <div className="cards">
      {rows.map((row, i) => (
        <article key={row.name} className="card">
          {row.image ? (
            <div className="card-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={row.image} alt="" loading={i < 3 ? "eager" : "lazy"} decoding="async" />
            </div>
          ) : null}
          <div className="card-body">
            <h3>{row.page ? <Link href={row.page}>{row.name}</Link> : row.name}</h3>
            <p>{row.does}</p>
            {row.results.length ? (
              <ul className="stats">
                {row.results.map(([value, what]) => (
                  <li key={value}>
                    <b>{value}</b>
                    <span>{what}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            <ul className="tags" aria-label="Built with">
              {row.stack.split(/\.\s+|,\s+/).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="actions">
              {row.page ? (
                <span className="arrow" aria-hidden="true">
                  Read the write-up
                  <IconArrow />
                </span>
              ) : null}
              {row.code ? (
                <a className="code" href={row.code.href}>
                  Code on {row.code.label}
                </a>
              ) : (
                <span className="small">Code not public</span>
              )}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

function Rows({ rows }: { rows: ProjectRow[] }) {
  return (
    <ul className="timeline">
      {rows.map((row) => (
        <li key={row.name}>
          <span className="when">{row.stack}</span>
          <div>
            <h3>{row.page ? <Link href={row.page}>{row.name}</Link> : row.name}</h3>
            <p>{row.does}</p>
            {row.results.map(([value, what]) => (
              <p key={value} className="small">
                <b>{value}</b> {what}
              </p>
            ))}
            {row.code ? (
              <p className="small">
                <a href={row.code.href}>{row.code.label}</a>
              </p>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <p className="crumbs">
        <span>Work</span>
      </p>
      <h1>Projects</h1>
      <p className="lead intro">The main projects, with what I measured, and then smaller projects and coursework.</p>
      <section aria-labelledby="main-h">
        <h2 id="main-h" className="vh">
          Main projects
        </h2>
        <Cards rows={mainProjects} />
      </section>
      <section className="block" aria-labelledby="smaller-h">
        <h2 id="smaller-h">Smaller projects and coursework</h2>
        <Rows rows={smallerProjects} />
      </section>
    </>
  );
}
