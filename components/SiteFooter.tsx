import Link from "next/link";
import { footerNav } from "@/content/navigation";
import { profile } from "@/content/profile";
import { email, socials } from "@/content/socials";
import { siteConfig } from "@/content/site-config";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="wrap grid gap-8 py-10 text-sm sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-semibold text-fg">{profile.name}</p>
          <p className="mt-2 max-w-[38ch] leading-relaxed text-muted">
            Computer engineering senior at Fort Lewis College. Incoming MSE in Robotics student at the
            University of Pennsylvania, Fall 2027.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="label">Site</p>
          <ul className="mt-2 space-y-0.5">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link tap">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="label">Contact</p>
          <ul className="mt-2 space-y-0.5">
            <li>
              <a href={`mailto:${email}`} className="link tap break-all">
                {email}
              </a>
            </li>
            {socials
              .filter((s) => s.kind !== "email")
              .map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="link tap">
                    {s.label}
                  </a>
                </li>
              ))}
            <li>
              <a href={siteConfig.resumePdfPath} className="link tap">
                Resume (PDF)
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
