import Link from "next/link";

export function Header() {
  return (
    <header className="tavern-header">
      <Link href="/" className="tavern-logo">
        <span className="tavern-logo-icon" aria-hidden>🍺</span>
        <h1>Student Cafeteria</h1>
        <p className="tavern-subtitle">Daily menu &amp; reviews</p>
      </Link>
    </header>
  );
}
