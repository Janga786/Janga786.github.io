import Link from "next/link";
import { experience, profile, skills } from "@/content/profile";

/** Education, experience, skills and courses: the same facts on About and Resume. */
export function Background() {
  return (
    <>
      <section className="block" aria-labelledby="education-h">
        <h2 id="education-h">Education</h2>
        <dl className="rows wide plain">
          {profile.education.map((e) => (
            <div key={e.school}>
              <dt>{e.school}</dt>
              <dd>{e.detail}</dd>
            </div>
          ))}
          <div>
            <dt>Courses</dt>
            <dd>{profile.courses}</dd>
          </div>
        </dl>
      </section>
      <section className="block" aria-labelledby="experience-h">
        <h2 id="experience-h">Experience</h2>
        <dl className="rows wide plain">
          {experience.map((job) => (
            <div key={job.title}>
              <dt>{job.dateLabel}</dt>
              <dd>
                <h3>
                  <Link href={job.href}>{job.title}</Link>
                </h3>
                <p className="small">{job.organization}.</p>
                <p>{job.summary}</p>
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="block" aria-labelledby="skills-h">
        <h2 id="skills-h">Skills</h2>
        <dl className="rows wide plain">
          {skills.map((g) => (
            <div key={g.title}>
              <dt>{g.title}</dt>
              <dd>{g.items}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
