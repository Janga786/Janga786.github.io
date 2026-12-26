import Link from "next/link";
import { IconDownload, IconGitHub, IconLinkedIn, IconMail } from "@/components/Icons";
import { internship } from "@/content/profile";
import { siteConfig } from "@/content/site-config";
import { email, socials } from "@/content/socials";

const icons: Record<string, React.ReactNode> = { GitHub: <IconGitHub />, LinkedIn: <IconLinkedIn /> };

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-cta">
          <div>
            <p className="kicker">Contact</p>
            <p className="foot-line">
              Looking for a {internship.role}.
            </p>
            <p className="foot-sub">{internship.dates}. U.S. citizen.</p>
          </div>
          <div className="cta">
            <a className="btn primary" href={"mailto:" + email}>
              <IconMail />
              {email}
            </a>
            <a className="btn" href={siteConfig.resumePdfPath}>
              <IconDownload />
              Resume (PDF)
            </a>
            {socials.map((s) => (
              <a key={s.href} className="btn" href={s.href}>
                {icons[s.label]}
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <div className="foot-links">
          <span>Jangara Bliss</span>
          <Link href="/projects/">Work</Link>
          <Link href="/about/">About</Link>
          <Link href="/resume/">Resume as text</Link>
          <Link href="/writing/">Reports and records</Link>
          <a href={siteConfig.sourceUrl}>Source of this site</a>
        </div>
      </div>
    </footer>
  );
}
