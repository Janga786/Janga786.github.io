/** Content types. Everything on the site comes from /content through these. */

/** Where a result was obtained. Shown under every value in a results table. */
export type Where = "hardware" | "simulation" | "coursework" | "software";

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
}

/** Charts and diagrams that a story section can show. */
export type FigureName = "detection" | "arm-flow" | "loop" | "trace-error" | "benchmark-runs" | "relay-flow" | "sampler-flow";

/** One titled part of a project page. */
export interface StorySection {
  /** Anchor. Some are linked from older pages, so keep them stable. */
  id: string;
  heading: string;
  /** Course or context, under the heading. */
  context?: string;
  body: string[];
  list?: string[];
  figure?: FigureName;
  media?: MediaItem[];
  links?: SourceLink[];
}

export interface Project {
  slug: string;
  title: string;
  dateLabel: string;
  role: string;
  stack: string;
  /** One or two sentences under the title. */
  summary: string;
  code: SourceLink[];
  /** The first media item is shown under the header. */
  media: MediaItem[];
  story: StorySection[];
  results: ResultRow[];
  /** Measurements behind the main results, shown in a second table. */
  supporting?: ResultRow[];
  limits: string[];
  /** Team, advisor, other people's work. */
  credit: string[];
  seoDescription: string;
}

export interface WritingItem {
  slug: string;
  title: string;
  typeLabel: string;
  summary: string;
  link: string;
  dateLabel: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ExperienceItem {
  title: string;
  organization: string;
  dateLabel: string;
  /** For the home page: one short line. */
  short: string;
  summary: string;
  href: string;
}

export interface SkillGroup {
  title: string;
  items: string;
}
