import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { experience, profile, skills } from "@/content/profile";
import { siteConfig } from "@/content/site-config";
import { SectionHead } from "@/components/SectionHead";

const description =
  "Resume of Jangara Bliss: computer engineering senior at Fort Lewis College, incoming MSE in Robotics student at the University of Pennsylvania. One-page PDF and a summary.";

export const metadata: Metadata = {
  title: "Resume",
  description,
  ...pageMetadata({ path: "/resume/", title: "Resume | Jangara Bliss", description }),
};

export default function ResumePage() {
  return (
    <div className="wrap pt-10 sm:pt-14">
      <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">Resume</h1>
      <p className="mt-4 max-w-[52ch] text-lg leading-snug text-fg sm:text-xl">{profile.who}</p>
      <p className="mt-3 max-w-[58ch] leading-relaxed text-muted">{profile.availability}</p>
      <p className="mt-6">
        <a href={siteConfig.resumePdfPath} className="btn btn-primary">
          Download the one-page resume (PDF)
        </a>
      </p>

      <section aria-labelledby="education-h" className="pt-14 sm:pt-16">
        <SectionHead index="01" id="education-h" title="Education" />
        <dl className="divide-y divide-line border-y border-line">
          {profile.education.map((e) => (
            <div key={e.school} className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
              <dt className="font-semibold text-fg">{e.school}</dt>
              <dd className="leading-relaxed text-muted">{e.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="experience-h" className="pt-14 sm:pt-16">
        <SectionHead index="02" id="experience-h" title="Experience" />
        <ol className="divide-y divide-line border-y border-line">
          {experience.map((x) => (
            <li key={x.title} className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
              <p className="label pt-1">{x.dateLabel}</p>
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
                <p className="mt-1.5 max-w-[70ch] text-sm leading-relaxed text-muted">{x.summary}</p>
              </div>
            </li>
          ))}
          <li className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
            <p className="label pt-1">2025 to 2026</p>
            <div>
              <h3 className="font-semibold tracking-tight text-fg">
                <Link href="/projects/embedded-hardware-systems/" className="tap hover:text-accent">
                  Hardware and embedded projects
                </Link>
              </h3>
              <p className="mt-1.5 max-w-[70ch] text-sm leading-relaxed text-muted">
                FPGA digital logic in Verilog on a Basys 3, CMOS VLSI design in SPICE, register-level C on an
                ATmega2560, and a custom ATmega2560 board designed in Autodesk EAGLE, then assembled and programmed.
              </p>
            </div>
          </li>
        </ol>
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
    </div>
  );
}
