import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { experience, profile, skills } from "@/content/profile";
import { email, socials } from "@/content/socials";
import { siteConfig } from "@/content/site-config";
import { BulletList } from "@/components/BulletList";
import { SectionHead } from "@/components/SectionHead";

const description =
  "Jangara Bliss: computer engineering senior at Fort Lewis College and incoming MSE in Robotics student at the University of Pennsylvania. Education, experience, skills and contact.";

export const metadata: Metadata = {
  title: "About",
  description,
  ...pageMetadata({ path: "/about/", title: "About | Jangara Bliss", description }),
};

export default function AboutPage() {
  return (
    <div className="wrap pt-10 sm:pt-14">
      <div className="grid gap-10 md:grid-cols-[1fr_15rem] md:gap-14">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">About</h1>
          <p className="mt-4 max-w-[52ch] text-lg leading-snug text-fg sm:text-xl">{profile.who}</p>
          <div className="mt-6 max-w-[66ch] space-y-4 leading-relaxed text-muted">
            {profile.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p>{profile.availability}</p>
          </div>
          <div className="mt-6 max-w-[66ch] leading-relaxed text-muted">
            <h2 className="label">Research interests</h2>
            <p className="mt-2">{profile.direction}</p>
            <p className="mt-2">{profile.longerAim}</p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            <li>
              <a href={siteConfig.resumePdfPath} className="btn btn-primary">
                Resume (PDF)
              </a>
            </li>
            <li>
              <a href={`mailto:${email}`} className="btn">
                {email}
              </a>
            </li>
            {socials
              .filter((s) => s.kind !== "email")
              .map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="btn">
                    {s.label}
                  </a>
                </li>
              ))}
          </ul>
        </div>
        <figure className="max-w-[15rem]">
          <div className="overflow-hidden rounded-xl border border-line bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/profile.webp"
              alt="Portrait of Jangara Bliss."
              width={640}
              height={965}
              decoding="async"
              className="block w-full"
            />
          </div>
          <figcaption className="label mt-2.5">{profile.location}</figcaption>
        </figure>
      </div>

      <section aria-labelledby="education-h" className="pt-14 sm:pt-16">
        <SectionHead index="01" id="education-h" title="Education" />
        <dl className="divide-y divide-line border-y border-line">
          {profile.education.map((e) => (
            <div key={e.school} className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
              <dt className="font-semibold text-fg">{e.school}</dt>
              <dd className="leading-relaxed text-muted">{e.detail}</dd>
            </div>
          ))}
          <div className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
            <dt className="font-semibold text-fg">Coursework</dt>
            <dd className="leading-relaxed text-muted">{profile.coursework}</dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="experience-h" className="pt-14 sm:pt-16">
        <SectionHead index="02" id="experience-h" title="Research and engineering experience" />
        <ol className="divide-y divide-line border-y border-line">
          {experience.map((x) => (
            <li key={x.title} className="grid gap-2 py-5 sm:grid-cols-[16rem_1fr] sm:gap-6">
              <div>
                <p className="label">{x.dateLabel}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{x.organization}</p>
              </div>
              <div>
                <h3 className="font-semibold tracking-tight text-fg">
                  {x.href ? (
                    <Link href={x.href} className="tap hover:text-accent">
                      {x.title}
                    </Link>
                  ) : (
                    x.title
                  )}
                </h3>
                <p className="mt-2 max-w-[70ch] leading-relaxed text-muted">{x.summary}</p>
                {x.href ? (
                  <p className="mt-2 text-sm">
                    <Link href={x.href} className="link tap">
                      Result, evidence and limits
                    </Link>
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm">
          <Link href="/projects/embedded-hardware-systems/" className="link tap">
            Hardware and embedded projects
          </Link>
        </p>
      </section>

      <section aria-labelledby="skills-h" className="pt-14 sm:pt-16">
        <SectionHead index="03" id="skills-h" title="Skills" />
        <dl className="divide-y divide-line border-y border-line">
          {skills.map((g) => (
            <div key={g.title} className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
              <dt className="font-semibold text-fg">{g.title}</dt>
              <dd className="leading-relaxed text-muted">{g.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="grid gap-x-12 lg:grid-cols-2">
        <section aria-labelledby="leadership-h" className="pt-14 sm:pt-16">
          <SectionHead index="04" id="leadership-h" title="Leadership and service" />
          <BulletList items={[...profile.leadership]} />
        </section>
        <section aria-labelledby="honors-h" className="pt-14 sm:pt-16">
          <SectionHead index="05" id="honors-h" title="Honors and programs" />
          <BulletList items={[...profile.honors]} />
        </section>
      </div>
    </div>
  );
}
