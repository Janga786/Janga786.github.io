import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist on Jangara Bliss's site.",
  openGraph: { title: "Page not found | Jangara Bliss", description: "This page does not exist on Jangara Bliss's site." },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="wrap py-20 sm:py-28">
      <p className="label text-accent">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">This page does not exist.</h1>
      <p className="mt-4 max-w-[52ch] leading-relaxed text-muted">
        The address may be mistyped, or the page may have moved. These are the main pages:
      </p>
      <ul className="mt-6 flex flex-wrap gap-2.5">
        <li>
          <Link href="/" className="btn btn-primary">
            Home
          </Link>
        </li>
        <li>
          <Link href="/projects/" className="btn">
            Work
          </Link>
        </li>
        <li>
          <Link href="/projects/embedded-hardware-systems/" className="btn">
            Hardware
          </Link>
        </li>
        <li>
          <Link href="/about/" className="btn">
            About
          </Link>
        </li>
        <li>
          <Link href="/resume/" className="btn">
            Resume
          </Link>
        </li>
      </ul>
    </div>
  );
}
