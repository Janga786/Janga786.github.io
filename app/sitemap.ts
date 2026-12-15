import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { allProjects } from "@/content/projects";

// Required for `output: "export"`: generated at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/projects/", "/about/", "/resume/", "/writing/"];
  return [
    ...pages.map((p) => ({ url: absoluteUrl(p), changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...allProjects.map((p) => ({
      url: absoluteUrl(`/projects/${p.slug}/`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
