import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { projectsInGroup } from "@/content/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHead } from "@/components/SectionHead";

const description =
  "All projects, real hardware first: a crack-inspection robot arm, a Booster K1 humanoid, a hexapod, two revived Rethink arms, FPGA and embedded work, and simulation and software projects.";

export const metadata: Metadata = {
  title: "Work",
  description,
  ...pageMetadata({ path: "/projects/", title: "Work | Jangara Bliss", description }),
};

const groups = [
  { key: "robots", title: "Real robots", cols: "md:grid-cols-2" },
  { key: "hardware", title: "Hardware and embedded", cols: "md:grid-cols-2" },
  { key: "simulation", title: "Simulation and software", cols: "md:grid-cols-2" },
  { key: "more", title: "Other work", cols: "md:grid-cols-2" },
] as const;

export default function ProjectsPage() {
  return (
    <div className="wrap pt-10 sm:pt-14">
      <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">Work</h1>
      <p className="mt-3 max-w-[62ch] leading-relaxed text-muted sm:text-lg">
        Real hardware first, then simulation. Each page states the result, the evidence behind it, and its limits.
      </p>
      <p className="mt-3 max-w-[70ch] leading-relaxed text-muted">
        Robot learning runs through three of these pages:{" "}
        <Link href="/projects/k1-navila-research/" className="link">
          the K1 humanoid
        </Link>{" "}
        (a PPO walking policy in simulation, a pretrained vision-language model on the real robot, a benchmark and an
        ablation),{" "}
        <Link href="/projects/xembench/" className="link">
          xembench
        </Link>{" "}
        (behavior-cloning baselines in simulation) and{" "}
        <Link href="/projects/legacy-robot-restoration-inspection/" className="link">
          the Sawyer and Baxter page
        </Link>{" "}
        (a detector trained on synthetic data).
      </p>
      {groups.map((group, i) => (
        <section key={group.key} aria-labelledby={`${group.key}-h`} className="pt-12 sm:pt-16">
          <SectionHead index={`0${i + 1}`} id={`${group.key}-h`} title={group.title} />
          <div className={`grid gap-5 ${group.cols}`}>
            {projectsInGroup(group.key).map((p, j) => (
              <ProjectCard
                key={p.slug}
                project={p}
                eager={i === 0 && j < 2}
                showImage={group.key === "robots" || group.key === "hardware"}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
