import type { Metadata } from "next";
import { IconOut } from "@/components/Icons";
import { writing } from "@/content/writing";
import { pageMetadata } from "@/lib/seo";

const description =
  "Public reports and run records behind the results on this site: arm session records, the humanoid benchmark report and evidence ledger, and project documentation.";

export const metadata: Metadata = {
  title: "Reports and records",
  description,
  ...pageMetadata({ path: "/writing/", title: "Reports and records | Jangara Bliss", description }),
};

export default function WritingPage() {
  return (
    <>
      <h1>Reports and records</h1>
      <p className="lead intro">
        The documents behind the numbers on this site, all in my public repositories. None is peer reviewed.
      </p>
      <ul className="timeline block">
        {writing.map((w) => (
          <li key={w.slug}>
            <span className="when">
              {w.typeLabel}, {w.dateLabel}
            </span>
            <div>
              <h2>
                <a href={w.link}>
                  {w.title}
                  <IconOut />
                </a>
              </h2>
              <p>{w.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
