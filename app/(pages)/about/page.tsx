import type { Metadata } from "next";
import Link from "next/link";
import { Education } from "@/components/Background";
import { IconDownload, IconGitHub, IconLinkedIn, IconMail } from "@/components/Icons";
import { availability, profile } from "@/content/profile";
import { siteConfig } from "@/content/site-config";
import { email, socials } from "@/content/socials";
import { pageMetadata } from "@/lib/seo";

const description =
  "Jangara Bliss: robotics engineer and computer engineering senior at Fort Lewis College, starting the MSE in Robotics at the University of Pennsylvania in Fall 2027. Education, leadership, honors and contact.";

export const metadata: Metadata = {
  title: "About",
  description,
  ...pageMetadata({ path: "/about/", title: "About | Jangara Bliss", description }),
};

function List({ items }: { items: readonly string[] }) {
  return (
    <div className="text">
      <ul className="bullets">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <h1>About</h1>
      <div className="about-top">
        <div className="text">
          {profile.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>{availability}</p>
          <div className="cta">
            <a className="btn primary" href={siteConfig.resumePdfPath}>
              <IconDownload />
              Resume (PDF)
            </a>
            {socials.map((s) => (
              <a key={s.href} className="btn" href={s.href}>
                {s.label === "GitHub" ? <IconGitHub /> : <IconLinkedIn />}
                {s.label}
              </a>
            ))}
            <a className="btn" href={"mailto:" + email}>
              <IconMail />
              {email}
            </a>
          </div>
        </div>
        <figure>
          <div className="frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/profile.webp" alt="Portrait of Jangara Bliss." width={640} height={965} decoding="async" />
          </div>
        </figure>
      </div>
      <Education />
      <section className="block" aria-labelledby="leadership-h">
        <h2 id="leadership-h">Leadership and service</h2>
        <List items={profile.leadership} />
      </section>
      <section className="block" aria-labelledby="honors-h">
        <h2 id="honors-h">Honors and programs</h2>
        <List items={profile.honors} />
      </section>
      <nav className="pager" aria-label="More">
        <Link href="/resume/">
          <span>Resume</span>
          Experience and skills
        </Link>
        <Link href="/projects/" className="next">
          <span>Work</span>
          Projects, with what I measured
        </Link>
      </nav>
    </>
  );
}
