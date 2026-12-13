import { siteConfig } from "@/content/site-config";

/** Absolute URL for a site path such as "/projects/". */
export function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.siteUrl).toString();
}
