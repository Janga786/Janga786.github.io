import { availability } from "@/content/profile";

/** Site-wide settings. */
export const siteConfig = {
  siteUrl: "https://janga786.github.io",
  sourceUrl: "https://github.com/Janga786/Janga786.github.io",
  name: "Jangara Bliss",
  /** Browser title and link-preview title for the home page. */
  homeTitle: "Jangara Bliss, software engineer",
  titleTemplate: "%s | Jangara Bliss",
  description: `Software engineer and computer engineering senior building software that runs on real machines. ${availability}`,
  /** Served byte for byte from /public. */
  resumePdfPath: "/resume.pdf",
} as const;
