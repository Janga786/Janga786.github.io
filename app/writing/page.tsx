import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { writing } from "@/content/writing";

const description =
  "Public reports and run records behind the results on this site: arm session records, the K1 benchmark report and evidence ledger, and project documentation.";

export const metadata: Metadata = {
  title: "Reports and records",
  description,
  ...pageMetadata({ path: "/writing/", title: "Reports and records | Jangara Bliss", description }),
};

export default function WritingPage() {
  return (
    <div className="wrap pt-10 sm:pt-14">
      <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">Reports and records</h1>
      <p className="mt-3 max-w-[62ch] leading-relaxed text-muted sm:text-lg">
        The documents behind the numbers on this site. They are public reports and run records in my repositories.
        None is peer reviewed.
      </p>
      <ul className="mt-10 divide-y divide-line border-y border-line">
        {writing.map((w) => (
          <li key={w.slug} className="grid gap-1 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
            <p className="label pt-1">
              {w.typeLabel}
              <span aria-hidden="true"> · </span>
              {w.dateLabel}
            </p>
            <div>
              <h2 className="font-semibold tracking-tight text-fg">
                <a href={w.link} className="tap hover:text-accent">
                  {w.title}
                </a>
              </h2>
              <p className="mt-1.5 max-w-[70ch] leading-relaxed text-muted">{w.summary}</p>
              <p className="mt-2 text-sm">
                <a href={w.link} className="link tap" aria-label={`${w.title}: open on GitHub`}>
                  Open on GitHub
                </a>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
