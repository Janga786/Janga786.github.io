/** Site-wide settings. */
export const siteConfig = {
  siteUrl: "https://janga786.github.io",
  name: "Jangara Bliss",
  /** Browser title and link-preview title for the home page. */
  homeTitle: "Jangara Bliss: robot learning, control and embedded hardware",
  titleTemplate: "%s | Jangara Bliss",
  description:
    "Computer engineering senior at Fort Lewis College and incoming MSE in Robotics student at the University of Pennsylvania (Fall 2027). Robot learning and control for real robots, and the embedded and hardware layer under them. The policies I have trained have not yet worked outside simulation.",
  /** Served byte-for-byte from /public. */
  resumePdfPath: "/resume.pdf",
} as const;
