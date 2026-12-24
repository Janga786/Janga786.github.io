import type { Metadata } from "next";
import { Background } from "@/components/Background";
import { availability } from "@/content/profile";
import { siteConfig } from "@/content/site-config";
import { pageMetadata } from "@/lib/seo";

const description =
  "Resume of Jangara Bliss, computer engineering senior at Fort Lewis College, starting the MSE in Robotics at the University of Pennsylvania in Fall 2027. One-page PDF and the same facts as text.";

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
        <a href={siteConfig.resumePdfPath}>Open the one-page resume (PDF)</a>
      </p>
      <p className="intro">{availability} U.S. citizen.</p>
      <Background />
    </>
  );
}
