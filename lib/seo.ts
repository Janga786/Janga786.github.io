import type { Metadata } from "next";
import { siteConfig } from "@/content/site-config";

/** Absolute URL for a site path such as "/projects/". */
export function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.siteUrl).toString();
}

const defaultImageAlt =
  "Jangara Bliss: computer engineering senior at Fort Lewis College, incoming MSE in Robotics student at the University of Pennsylvania. Photo of a robot arm with a wrist depth camera.";

/**
 * Link-preview metadata for one page: canonical URL, Open Graph and Twitter
 * tags, and a 1200 x 630 preview image at /og/<image>/card.png.
 */
export function pageMetadata({
  path,
  title,
  description,
  image = "home",
  imageAlt = defaultImageAlt,
  type = "website",
}: {
  path: string;
  /** Full link-preview title. */
  title: string;
  description: string;
  /** "home" or a project slug. */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
}): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  const images = [{ url: `/og/${image}/card.png`, width: 1200, height: 630, alt: imageAlt, type: "image/png" }];
  return {
    alternates: { canonical: path },
    openGraph: { type, url: path, siteName: siteConfig.name, locale: "en_US", title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
