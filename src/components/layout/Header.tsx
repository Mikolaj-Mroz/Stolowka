import Link from "next/link";

export function Header() {
  return (
    <header className="tawerna-header">
      <Link href="/" className="tawerna-logo">
        <span className="tawerna-logo-ikonka" aria-hidden>🍺</span>
        <h1>Stołówka Studencka</h1>
        <p className="tawerna-naglowek-podtytul">Menu dnia i opinie</p>
      </Link>
    </header>
  );
}
