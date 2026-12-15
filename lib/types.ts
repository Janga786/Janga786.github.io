/**
 * Shared content types. Everything rendered on the site comes from /content
 * through these types.
 */

/** Where a result ran. Shown as a tag next to every result and figure. */
export type Where = "hardware" | "simulation" | "coursework" | "software";

/** Home and index grouping, in display order. */
export type ProjectGroup = "robots" | "hardware" | "simulation" | "more";

export interface SourceLink {
  label: string;
  href: string;
}

/** One measured result: the number, the conditions it holds under, the record. */
export interface ResultRow {
  label: string;
  value: string;
  /** Conditions and caveats. Never optional: a number without them is a claim. */
  detail: string;
  where: Where;
  source?: SourceLink;
  /** A second record, when the row draws on two. */
  source2?: SourceLink;
}

export interface MediaItem {
  kind: "image" | "video";
  src: string;
  /** 800 px wide variant for small screens (images). */
  srcSmall?: string;
  /** Poster frame (videos). */
  poster?: string;
  /** Clip length in seconds, read from the file (videos). */
  seconds?: number;
  width: number;
  height: number;
  alt: string;
  /** States exactly what is shown, with the same caveats as the text. */
  caption: string;
  where?: Where;
}

/** A titled block inside a project page (used by the hardware page). */
export interface ProjectSection {
  id: string;
  heading: string;
  where: Where[];
  /** Course or context line under the heading. */
  context?: string;
  body: string[];
  results?: ResultRow[];
  media?: MediaItem[];
  limits?: string[];
  links?: SourceLink[];
}

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  group: ProjectGroup;
  where: Where[];
  dateLabel: string;
  /** One or two sentences: what it is and the result. Used on cards. */
  summary: string;
  /** Opening paragraphs on the project page. */
  lead: string[];
  results: ResultRow[];
  /** Measurements behind the main results, shown in a second table. */
  supporting?: ResultRow[];
  did: string[];
  limits: string[];
  /** Team, advisor, upstream systems. */
  credit: string[];
  media: MediaItem[];
  sections?: ProjectSection[];
  links: SourceLink[];
  /** Card image (falls back to the first media item's image or poster). */
  cardImage?: { src: string; width: number; height: number; alt: string };
  seoDescription: string;
  sortOrder: number;
}

export interface WritingItem {
  slug: string;
  title: string;
  typeLabel: string;
  summary: string;
  status: string;
  link: string;
  dateLabel: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  kind: "github" | "linkedin" | "email";
}

export interface ExperienceItem {
  title: string;
  organization: string;
  dateLabel: string;
  summary: string;
  href?: string;
}

export interface SkillGroup {
  title: string;
  items: string;
}

export interface HeadlineResult {
  value: string;
  /** Small text before the value, e.g. "under 1% to". */
  prefix?: string;
  text: string;
  where: Where;
  href: string;
}
