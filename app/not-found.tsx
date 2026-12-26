import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const description = "This page does not exist on Jangara Bliss's site.";

export const metadata: Metadata = {
  title: "Page not found",
  description,
  alternates: {},
  openGraph: { title: "Page not found | Jangara Bliss", description },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="wrap page">
        <p className="kicker">404</p>
        <h1>There is no page at this address.</h1>
        <p className="lead intro">
          Try the <Link href="/">home page</Link> or the <Link href="/projects/">list of projects</Link>, or open{" "}
          <a href="/resume.pdf">my resume</a>.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
