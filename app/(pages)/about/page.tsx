import type { Metadata } from "next";
import { Background } from "@/components/Background";
import { availability, profile } from "@/content/profile";
import { siteConfig } from "@/content/site-config";
import { email, socials } from "@/content/socials";
import { pageMetadata } from "@/lib/seo";

const description =
  "Jangara Bliss: computer engineering senior at Fort Lewis College, starting the MSE in Robotics at the University of Pennsylvania in Fall 2027. Education, experience, skills and contact.";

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
      <div className="about-top">
        <div className="text">
          <h1>About</h1>
          {profile.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>{availability}</p>
          <p className="links">
            <a href={siteConfig.resumePdfPath}>Resume (PDF)</a>
            {socials.map((s) => (
              <a key={s.href} href={s.href}>
                {s.label}
              </a>
            ))}
            <a href={`mailto:${email}`}>{email}</a>
          </p>
        </div>
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/profile.webp" alt="Portrait of Jangara Bliss." width={640} height={965} decoding="async" />
        </figure>
      </div>
      <Background />
      <section className="block" aria-labelledby="leadership-h">
        <h2 id="leadership-h">Leadership and service</h2>
        <List items={profile.leadership} />
      </section>
      <section className="block" aria-labelledby="honors-h">
        <h2 id="honors-h">Honors and programs</h2>
        <List items={profile.honors} />
      </section>
    </>
  );
}
