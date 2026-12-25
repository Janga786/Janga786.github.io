import Link from "next/link";
import { primaryNav } from "@/content/navigation";
import { profile } from "@/content/profile";
import { ThemeToggle } from "@/components/ThemeToggle";

export function SiteHeader() {
  return (
    <header className="top">
      <div className="wrap">
        <Link href="/" className="name">
          {profile.name}
        </Link>
        <nav aria-label="Main">
          <ul>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
