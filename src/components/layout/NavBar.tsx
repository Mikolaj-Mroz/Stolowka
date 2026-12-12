"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const linki = [
  { href: "/", label: "Menu dnia" },
  { href: "/ranking", label: "Ranking" },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="tawerna-nav">
      <ul>
        {linki.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className={`tawerna-nav-link ${pathname === l.href ? "aktywny" : ""}`}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
