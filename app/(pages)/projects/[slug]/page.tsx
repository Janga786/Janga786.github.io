import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DetectionRecall } from "@/components/DetectionRecall";
import { Figure } from "@/components/Figure";
import { Flow, FlowList } from "@/components/Flow";
import { LoopHistogram } from "@/components/LoopHistogram";
import { ResultsTable } from "@/components/ResultsTable";
import { RunsTable } from "@/components/RunsTable";
import { Toc, type TocItem } from "@/components/Toc";
import { TraceErrorPlot } from "@/components/TraceErrorPlot";
import { relayFlow } from "@/content/flows";
import timing from "@/content/loop-timing.json";
import { mainProjects } from "@/content/project-table";
import { getProject, projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import type { FigureName, MediaItem, SourceLink } from "@/lib/types";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.seoDescription,
    ...pageMetadata({
      path: `/projects/${project.slug}/`,
      title: `${project.title} | Jangara Bliss`,
      description: project.seoDescription,
      image: project.slug,
      imageAlt: `${project.title}: a photo or figure from the project.`,
      type: "article",
    }),
  };
}

function LoopTiming() {
  const n = (x: number) => x.toLocaleString("en-US");
  const rows: [string, string][] = [
    ["Runs", String(timing.runs.length)],
    ["Cycles", n(timing.cycles)],
    ["Median", `${timing.median.toFixed(1)} ms`],
    ["p99", `${timing.p99.toFixed(1)} ms`],
    ["p99.9", `${timing.p999.toFixed(1)} ms`],
    ["Worst", `${timing.max.toFixed(1)} ms`],
    ["Arm parks above", "50 ms"],
  ];
  return (
    <>
      <LoopHistogram
        wide={[920, 300]}
        caption="The 13 whole-arm runs from October 2026 in the public repository; single-joint tests are left out. Two runs are from before the guard was added, and sending motion in pieces came in November. November's crack runs were slower: over whole runs on 18 November the p99 was 17 to 18 ms. The bars are 0.5 ms wide."
      />
      <table className="data percentiles">
        <caption className="vh">Loop period, October 2026</caption>
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k}>
              <th scope="row">{k}</th>
              <td className="n">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

const figures: Record<FigureName, React.ReactNode> = {
  detection: (
    <DetectionRecall
      wide={[920, 300]}
      caption="One pair of dots per frame, sorted by the earlier result. Found means a detection within 1 mm of the true main crack line; the side branch is not counted. The later dots are from the version with two image scales. With three the average is 86%, lowest frame 80%."
    />
  ),
  loop: <LoopTiming />,
  "trace-error": <TraceErrorPlot />,
  "benchmark-runs": <RunsTable />,
  "arm-flow": (
    <Flow
      caption="How a crack becomes motion. The planner never talks to the motors."
      steps={[
        {
          title: "Planner",
          text: "Camera frames, crack model on the GPU, path in 3D, joint angles.",
          passes: "motion file, written then renamed",
        },
        {
          title: "Runner",
          text: "Checks the file. Then every 5 ms: seven commands through the guard, seven readings back, one log row.",
          passes: "USB to CAN",
        },
        { title: "Seven motors", text: "Each driver closes its own position loop." },
      ]}
    />
  ),
  "relay-flow": <FlowList title="How a camera frame becomes a step" steps={relayFlow.steps} caption={relayFlow.caption} narrow />,
  "sampler-flow": (
    <Flow
      caption="The sampler. Two interrupts and one flag."
      steps={[
        { title: "Timer interrupt", text: "Every 25 µs: start a conversion.", passes: "ADC, 13 µs" },
        { title: "ADC interrupt", text: "Wait for the trigger, then store 256 samples.", passes: "flag clears" },
        { title: "Main loop", text: "Find the crossings, print period and frequency." },
      ]}
    />
  ),
};

function Links({ links }: { links: SourceLink[] }) {
  return (
    <div className="links">
      {links.map((l) =>
        l.href.startsWith("/") ? (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ) : (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ),
      )}
    </div>
  );
}

function Media({ items }: { items: MediaItem[] }) {
  const size = (m: MediaItem) => (m.height > m.width ? "tall" : m.width < 520 ? "tiny" : undefined);
  return (
    <div className={items.every((m) => m.width < 300) ? "media small-media" : "media"}>
      {items.map((m) => (
        <Figure key={m.src} media={m} className={size(m)} />
      ))}
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <div className="text">
      <ul className="bullets">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.indexOf(project);
  const previous = projects[i - 1];
  const next = projects[i + 1];
  const [hero, ...media] = project.media;
  // The measured outcomes listed for this project on the work page, at most four.
  const tiles = mainProjects
    .filter((row) => row.page?.split("#")[0] === "/projects/" + project.slug + "/")
    .flatMap((row) => row.results)
    .slice(0, 4);
  const toc: TocItem[] = [
    ...project.story.map((s) => ({ id: s.id, label: s.heading })),
    ...(project.results.length ? [{ id: "results-h", label: "Results" }] : []),
    ...(project.limits.length ? [{ id: "limits-h", label: "Limits" }] : []),
    ...(project.credit.length ? [{ id: "credit-h", label: "Credit" }] : []),
    ...(media.length ? [{ id: "media-h", label: "More photos and video" }] : []),
  ];

  return (
    <article>
      <div className="progress" aria-hidden="true" />
      <header className="p-head">
        <div>
          <p className="crumbs">
            <Link href="/projects/">Work</Link>
            <span>/</span>
            <span>{project.dateLabel}</span>
          </p>
          <h1>{project.title}</h1>
          <p className="lead intro">{project.summary}</p>
          {tiles.length > 1 ? (
            <>
              <ul className={"tiles n" + tiles.length} aria-label="Measured results">
                {tiles.map(([value, what]) => (
                  <li key={value}>
                    <b>{value}</b>
                    <span>{what}</span>
                  </li>
                ))}
              </ul>
              {project.results.length ? (
                <p className="tiles-more">
                  <a href="#results-h">All results, with their conditions</a>
                </p>
              ) : null}
            </>
          ) : null}
        </div>
        <dl className="facts">
          <div>
            <dt>When</dt>
            <dd>{project.dateLabel}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>{project.stack}</dd>
          </div>
          {project.code.length ? (
            <div>
              <dt>Code</dt>
              <dd>
                <Links links={project.code} />
              </dd>
            </div>
          ) : null}
        </dl>
      </header>

      {hero ? (
        <Figure
          media={hero}
          eager
          sizes="(min-width: 1264px) 1200px, 100vw"
          className={hero.height > hero.width ? "p-hero hero-tall" : "p-hero"}
          maxWidth={hero.height > hero.width ? undefined : Math.min(hero.width, hero.width / hero.height < 1.6 ? 880 : 1200)}
        />
      ) : null}

      <div className="p-body">
        <Toc items={toc} />
        <div className="p-main">
          <div className="story">
            {project.story.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={s.id + "-h"}>
                <h2 id={s.id + "-h"}>{s.heading}</h2>
                <div className="text">
                  {s.context ? <p className="small">{s.context}</p> : null}
                  {s.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {s.list ? <Bullets items={s.list} /> : null}
                {s.figure ? figures[s.figure] : null}
                {s.links ? <Links links={s.links} /> : null}
                {s.media?.length ? <Media items={s.media} /> : null}
              </section>
            ))}
          </div>

          {project.results.length ? (
            <section className="block" aria-labelledby="results-h">
              <h2 id="results-h">Results</h2>
              <ResultsTable rows={project.results} caption={project.title + ": results"} />
            </section>
          ) : null}
          {project.supporting?.length ? (
            <details className="more">
              <summary>{project.supporting.length} supporting measurements</summary>
              <ResultsTable rows={project.supporting} caption={project.title + ": supporting measurements"} />
            </details>
          ) : null}
          {project.limits.length ? (
            <section className="block" aria-labelledby="limits-h">
              <h2 id="limits-h">Limits</h2>
              <Bullets items={project.limits} />
            </section>
          ) : null}
          {project.credit.length ? (
            <section className="block" aria-labelledby="credit-h">
              <h2 id="credit-h">Credit</h2>
              <div className="text">
                {project.credit.map((c) => (
                  <p key={c}>{c}</p>
                ))}
              </div>
            </section>
          ) : null}
          {media.length ? (
            <section className="block" aria-labelledby="media-h">
              <h2 id="media-h">More photos and video</h2>
              <Media items={media} />
            </section>
          ) : null}
        </div>
      </div>

      <nav className="pager" aria-label="More projects">
        {previous ? (
          <Link href={"/projects/" + previous.slug + "/"}>
            <span>Previous</span>
            {previous.title}
          </Link>
        ) : (
          <Link href="/projects/">
            <span>Back to</span>
            All projects
          </Link>
        )}
        {next ? (
          <Link href={"/projects/" + next.slug + "/"} className="next">
            <span>Next</span>
            {next.title}
          </Link>
        ) : (
          <Link href="/projects/" className="next">
            <span>Back to</span>
            All projects
          </Link>
        )}
      </nav>
    </article>
  );
}
