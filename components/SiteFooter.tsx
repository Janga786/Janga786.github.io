import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import { email, socials } from "@/content/socials";

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <a href={`mailto:${email}`}>{email}</a>
        {socials.map((s) => (
          <a key={s.href} href={s.href}>
            {s.label}
          </a>
        ))}
        <a href={siteConfig.resumePdfPath}>Resume (PDF)</a>
        <Link href="/writing/">Reports and records</Link>
        <a href={siteConfig.sourceUrl}>Source of this site</a>
      </div>
    </footer>
  );
}
