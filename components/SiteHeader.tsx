import Link from "next/link";
import { Nav } from "@/components/Nav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { primaryNav } from "@/content/navigation";
import { profile } from "@/content/profile";
import { siteConfig } from "@/content/site-config";
import { email, socials } from "@/content/socials";

export function SiteHeader() {
  const extra = [
    { label: "Resume (PDF)", href: siteConfig.resumePdfPath },
    ...socials,
    { label: "Email", href: "mailto:" + email },
  ];
  return (
    <header className="top">
      <div className="wrap">
        <Link href="/" className="brand">
          <span className="monogram" aria-hidden="true">
            JB
          </span>
          <span>{profile.name}</span>
        </Link>
        <Nav items={primaryNav} extra={extra} />
        <div className="top-actions">
          <ThemeToggle />
          <a className="btn sm" href={siteConfig.resumePdfPath}>
            Resume
          </a>
        </div>
      </div>
    </header>
  );
}
