import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/profile";
import { siteConfig } from "@/content/site-config";
import { email, socials } from "@/content/socials";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

// Downloaded at build time and served from this site.
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: siteConfig.homeTitle, template: siteConfig.titleTemplate },
  description: siteConfig.description,
  authors: [{ name: profile.name, url: siteConfig.siteUrl }],
  ...pageMetadata({ path: "/", title: siteConfig.homeTitle, description: siteConfig.description }),
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#121415" },
  ],
  colorScheme: "light dark",
};

/** Applies a saved theme before first paint, so the page never flashes. */
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: absoluteUrl("/"),
  email: `mailto:${email}`,
  description: siteConfig.description,
  affiliation: { "@type": "CollegeOrUniversity", name: "Fort Lewis College" },
  sameAs: socials.map((s) => s.href),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        {children}
      </body>
    </html>
  );
}
