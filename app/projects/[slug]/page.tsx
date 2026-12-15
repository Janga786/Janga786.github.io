import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allProjects, getProject, projects } from "@/content/projects";
import type { MediaItem, ProjectSection, SourceLink } from "@/lib/types";
import { BulletList } from "@/components/BulletList";
import { Figure } from "@/components/Figure";
import { ResultsTable } from "@/components/ResultsTable";
import { SectionHead } from "@/components/SectionHead";
import { TraceErrorPlot } from "@/components/TraceErrorPlot";
import { WhereTag } from "@/components/WhereTag";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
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

function isInternal(href: string) {
  return href.startsWith("/");
}

function LinkList({ links }: { links: SourceLink[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-0.5 text-sm">
      {links.map((l) => (
        <li key={l.href}>
          {isInternal(l.href) ? (
            <Link href={l.href} className="link tap">
              {l.label}
            </Link>
          ) : (
            <a href={l.href} className="link tap">
              {l.label}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Portrait clips and small frames sit in a narrow column so they are not blown up. */
function mediaClass(m: MediaItem) {
  if (m.height > m.width) return "sm:max-w-xs";
  if (m.width < 520) return "sm:max-w-md";
  return "";
}

function MediaGrid({ items }: { items: MediaItem[] }) {
  return (
    <div className="grid items-start gap-x-6 gap-y-8 md:grid-cols-2">
      {items.map((m) => (
        <Figure key={m.src} media={m} sizes="(min-width: 768px) 520px, 100vw" className={mediaClass(m)} />
      ))}
    </div>
  );
}

function SectionBlock({ section, index }: { section: ProjectSection; index: number }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-h`} className="pt-14 sm:pt-16">
      <div className="mb-6 border-t border-line-strong pt-3">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
          <span aria-hidden="true" className="label text-accent">
            {`0${index + 1}`}
          </span>
          <h2 id={`${section.id}-h`} className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">
            {section.heading}
          </h2>
          <span className="flex flex-wrap gap-1.5 self-center">
            {section.where.map((w) => (
              <WhereTag key={w} where={w} />
            ))}
          </span>
        </div>
        {section.context ? <p className="label mt-2">{section.context}</p> : null}
      </div>
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="max-w-[66ch] space-y-4 leading-relaxed text-fg">
            {section.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {section.results?.length ? (
            <div className="mt-6">
              <ResultsTable rows={section.results} caption={`${section.heading}: results`} />
            </div>
          ) : null}
          {section.links?.length ? (
            <div className="mt-5">
              <LinkList links={section.links} />
            </div>
          ) : null}
        </div>
        {section.limits?.length ? (
          <div>
            <h3 className="label mb-3">Limits</h3>
            <BulletList items={section.limits} />
          </div>
        ) : null}
      </div>
      {section.media?.length ? (
        <div className="mt-8">
          <MediaGrid items={section.media} />
        </div>
      ) : null}
    </section>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = allProjects.findIndex((p) => p.slug === project.slug);
  const prev = allProjects[i - 1];
  const next = allProjects[i + 1];
  const [hero, ...restMedia] = project.media;
  // The first three results, repeated above the fold. The table below has their conditions.
  // Pages with fewer than three results state them in the summary instead.
  const keyFigures = project.results.length >= 3 ? project.results.slice(0, 3) : [];
  let n = 0;
  const num = () => `0${++n}`;

  return (
    <article className="wrap pt-8 sm:pt-12">
      <nav aria-label="Breadcrumb" className="label">
        <Link href="/projects/" className="tap hover:text-fg">
          Work
        </Link>
        <span aria-hidden="true"> / </span>
        <span>{project.shortTitle}</span>
      </nav>

      <header className="mt-5">
        <div className="flex flex-wrap items-center gap-2">
          {project.where.map((w) => (
            <WhereTag key={w} where={w} />
          ))}
          <span className="label">{project.dateLabel}</span>
        </div>
        <h1 className="mt-3 max-w-[24ch] text-3xl font-semibold leading-tight tracking-tight text-fg sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-[64ch] text-lg leading-relaxed text-fg">{project.summary}</p>
        {keyFigures.length ? (
          <dl className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
            {keyFigures.map((r) => (
              <div key={r.label} className="flex flex-col-reverse justify-end bg-card px-5 py-4">
                <dt className="mt-1.5 text-sm leading-snug text-muted">{r.label}</dt>
                <dd className="flex flex-col items-start gap-2">
                  <WhereTag where={r.where} />
                  <span className="num text-xl font-medium text-fg">{r.value}</span>
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
        {keyFigures.length ? (
          <p className="mt-3 text-sm text-muted">
            <a href="#results-h" className="link">
              Conditions and records for each figure
            </a>
          </p>
        ) : null}
      </header>

      <div className={`mt-8 grid items-start gap-8 ${hero ? "lg:grid-cols-[1fr_1.1fr]" : ""}`}>
        <div className="max-w-[66ch] space-y-4 leading-relaxed text-muted">
          {project.lead.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {project.links.length ? (
            <div className="pt-2">
              <LinkList links={project.links} />
            </div>
          ) : null}
        </div>
        {hero ? (
          <Figure
            media={hero}
            eager
            sizes="(min-width: 1024px) 560px, 100vw"
            className={hero.height > hero.width ? "sm:max-w-sm" : ""}
          />
        ) : null}
      </div>

      {project.results.length ? (
        <section aria-labelledby="results-h" className="pt-14 sm:pt-16">
          <SectionHead index={num()} id="results-h" title="Results" />
          <ResultsTable rows={project.results} caption={`${project.title}: results`} />
          {project.slug === "rebot-crack-inspection" ? (
            <div className="mt-8">
              <TraceErrorPlot />
            </div>
          ) : null}
          {project.supporting?.length ? (
            <div className="mt-10">
              <h3 className="label mb-3">Supporting measurements</h3>
              <ResultsTable rows={project.supporting} caption={`${project.title}: supporting measurements`} />
            </div>
          ) : null}
        </section>
      ) : null}

      {project.sections?.map((section, k) => <SectionBlock key={section.id} section={section} index={k} />)}

      {project.did.length || project.limits.length ? (
        <div className="grid gap-x-12 lg:grid-cols-2">
          {project.did.length ? (
            <section aria-labelledby="did-h" className="pt-14 sm:pt-16">
              <SectionHead index={num()} id="did-h" title="What I did" />
              <BulletList items={project.did} />
            </section>
          ) : null}
          {project.limits.length ? (
            <section aria-labelledby="limits-h" className="pt-14 sm:pt-16">
              <SectionHead index={num()} id="limits-h" title="Limits and what is not claimed" />
              <BulletList items={project.limits} />
            </section>
          ) : null}
        </div>
      ) : null}

      {restMedia.length ? (
        <section aria-labelledby="media-h" className="pt-14 sm:pt-16">
          <SectionHead index={num()} id="media-h" title="Photos and video" />
          <MediaGrid items={restMedia} />
        </section>
      ) : null}

      {project.credit.length ? (
        <section aria-labelledby="credit-h" className="pt-14 sm:pt-16">
          <SectionHead index={num()} id="credit-h" title="Team and credit" />
          <div className="max-w-[70ch] space-y-3 leading-relaxed text-muted">
            {project.credit.map((c) => (
              <p key={c}>{c}</p>
            ))}
          </div>
        </section>
      ) : null}

      <nav aria-label="More work" className="mt-16 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
        {prev ? (
          <Link href={`/projects/${prev.slug}/`} className="group">
            <span className="label">Previous</span>
            <span className="mt-1 block font-medium text-fg group-hover:text-accent">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/projects/${next.slug}/`} className="group sm:text-right">
            <span className="label">Next</span>
            <span className="mt-1 block font-medium text-fg group-hover:text-accent">{next.title}</span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
