import { internship } from "@/content/profile";

/** Site-wide settings. */
export const siteConfig = {
  siteUrl: "https://janga786.github.io",
  sourceUrl: "https://github.com/Janga786/Janga786.github.io",
  name: "Jangara Bliss",
  /** Browser title and link-preview title for the home page. */
  homeTitle: "Jangara Bliss, perception and machine learning software",
  titleTemplate: "%s | Jangara Bliss",
  description: `I build perception and machine learning software for robots. Looking for a ${internship.role}.`,
  /** Served byte for byte from /public. */
  resumePdfPath: "/resume.pdf",
} as const;
