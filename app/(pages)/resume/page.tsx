import type { Metadata } from "next";
import Link from "next/link";
import { Education, Experience, Skills } from "@/components/Background";
import { IconDownload } from "@/components/Icons";
import { availability } from "@/content/profile";
import { siteConfig } from "@/content/site-config";
import { pageMetadata } from "@/lib/seo";

const description =
  "Resume of Jangara Bliss, robotics engineer and computer engineering senior at Fort Lewis College, starting the MSE in Robotics at the University of Pennsylvania in Fall 2027. One-page PDF, and my education, experience and skills as text.";

export const metadata: Metadata = {
  title: "Resume",
  description,
  ...pageMetadata({ path: "/resume/", title: "Resume | Jangara Bliss", description }),
};

export default function ResumePage() {
  return (
    <>
      <h1>Resume</h1>
      <p className="lead intro">
        {availability} U.S. citizen. Projects are on <Link href="/projects/">their own page</Link>.
      </p>
      <p className="cta intro">
        <a className="btn primary" href={siteConfig.resumePdfPath}>
          <IconDownload />
          Open the one-page resume (PDF)
        </a>
      </p>
      <Education />
      <Experience />
      <Skills />
    </>
  );
}
