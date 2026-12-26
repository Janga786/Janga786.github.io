"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { NavItem } from "@/lib/types";

/** Main links. A row on wide screens; a button that opens a panel on a phone. */
export function Nav({ items, extra }: { items: NavItem[]; extra: NavItem[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav aria-label="Main" className="nav" onKeyDown={(e) => (e.key === "Escape" ? close() : undefined)}>
      <ul className="nav-list">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} aria-current={path.startsWith(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls="menu-panel"
        aria-label={open ? "Close the menu" : "Open the menu"}
        onClick={() => setOpen(!open)}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          {open ? (
            <path d="M4 4l10 10M14 4 4 14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          ) : (
            <path d="M2.5 5.5h13M2.5 12.5h13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          )}
        </svg>
      </button>
      <div id="menu-panel" className="menu-panel" hidden={!open}>
        <ul>
          {[...items, ...extra].map((item) => (
            <li key={item.href}>
              {item.href.startsWith("/") && !item.href.endsWith(".pdf") ? (
                <Link href={item.href} onClick={close} aria-current={path.startsWith(item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              ) : (
                <a href={item.href} onClick={close}>
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
