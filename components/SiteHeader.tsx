import Link from "next/link";
import { primaryNav } from "@/content/navigation";
import { profile } from "@/content/profile";
import { ThemeToggle } from "@/components/ThemeToggle";

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-2 sm:py-3">
        <Link href="/" className="py-1.5 font-semibold tracking-tight text-fg hover:text-accent">
          {profile.name}
        </Link>
        <div className="order-2 sm:order-3">
          <ThemeToggle />
        </div>
        <nav aria-label="Main" className="order-3 -mx-2 w-full sm:order-2 sm:mx-0 sm:ml-auto sm:w-auto">
          <ul className="flex items-center gap-1 sm:gap-2">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-block rounded-md px-2 py-2 text-sm text-muted hover:text-fg sm:px-2.5"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
