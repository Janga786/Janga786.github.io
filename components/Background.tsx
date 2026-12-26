import Link from "next/link";
import { experience, profile, skills } from "@/content/profile";

export function Education() {
  return (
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
  );
}

export function Experience() {
  return (
    <section className="block" aria-labelledby="experience-h">
      <h2 id="experience-h">Experience</h2>
      <ul className="timeline">
        {experience.map((job) => (
          <li key={job.title}>
            <span className="when">{job.dateLabel}</span>
            <div>
              <h3>
                <Link href={job.href}>{job.title}</Link>
              </h3>
              <p className="org">{job.organization}.</p>
              <p>{job.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Skills() {
  return (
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
  );
}
