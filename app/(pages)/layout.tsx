import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

/** Every page except the home page, which has its own left column. */
export default function PagesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="wrap page">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
