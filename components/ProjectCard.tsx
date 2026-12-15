import Link from "next/link";
import type { Project } from "@/lib/types";
import { WhereTag } from "@/components/WhereTag";

/** Card for the home page and the work index. The whole title is the link. */
export function ProjectCard({
  project,
  eager = false,
  wide = false,
  showImage = true,
}: {
  project: Project;
  eager?: boolean;
  /** Plots and screenshots make poor card images; those cards are text only. */
  showImage?: boolean;
  /** Image beside the text on large screens. */
  wide?: boolean;
}) {
  const image = showImage ? project.cardImage : undefined;
  const top = project.results.slice(0, wide ? 3 : 2);

  return (
    <article
      className={`card relative flex flex-col overflow-hidden ${wide ? "lg:grid lg:grid-cols-[1.05fr_1fr]" : ""}`}
    >
      {image ? (
        <div className={`overflow-hidden border-b border-line bg-surface ${wide ? "lg:border-b-0 lg:border-r" : ""}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className={`block w-full object-cover ${wide ? "aspect-[16/10] lg:h-full lg:aspect-auto" : "aspect-[16/10]"}`}
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          {project.where.map((w) => (
            <WhereTag key={w} where={w} />
          ))}
          <span className="label">{project.dateLabel}</span>
        </div>
        <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-fg sm:text-xl">
          <Link href={`/projects/${project.slug}/`} className="after:absolute after:inset-0 hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 leading-relaxed text-muted">{project.summary}</p>
        {top.length > 0 ? (
          <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
            {top.map((r) => (
              <div key={r.label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                <dt className="text-muted">{r.label}</dt>
                <dd className="num font-medium text-fg">{r.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <p className="mt-auto pt-4 text-sm font-medium text-accent" aria-hidden="true">
          Result, evidence and limits →
        </p>
      </div>
    </article>
  );
}
