import type { Project } from "@/lib/types";
import { arm } from "./arm";
import { embedded } from "./embedded";
import { hexapod } from "./hexapod";
import { humanoid } from "./humanoid";
import { kinematics, musicDatabase, pointClouds, rethinkArms, xembench } from "./smaller";

/** Every project page, in reading order. */
export const projects: Project[] = [
  arm,
  humanoid,
  rethinkArms,
  xembench,
  hexapod,
  embedded,
  kinematics,
  pointClouds,
  musicDatabase,
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
