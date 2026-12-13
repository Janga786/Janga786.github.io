import type { SocialLink } from "@/lib/types";

export const email = "jangarabliss@gmail.com";

export const socials: SocialLink[] = [
  { kind: "github", label: "GitHub", href: "https://github.com/Janga786" },
  { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/jangarabliss/" },
  { kind: "email", label: "Email", href: `mailto:${email}` },
];
