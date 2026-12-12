"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Daily Menu" },
  { href: "/ranking", label: "Ranking" },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="tavern-nav">
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className={`tavern-nav-link ${pathname === l.href ? "active" : ""}`}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
