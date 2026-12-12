import Link from "next/link";

interface Props {
  href: string;
  label?: string;
}

export function BackLink({ href, label = "← Wróć" }: Props) {
  // TODO: link powrotny (Wyjście Ewakuacyjne)
  return <Link href={href}>{label}</Link>;
}
