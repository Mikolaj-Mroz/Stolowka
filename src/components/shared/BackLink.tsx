import Link from "next/link";

interface Props {
  href: string;
  label?: string;
}

export function BackLink({ href, label = "← Back" }: Props) {
  // TODO: back link (Emergency Exit)
  return <Link href={href}>{label}</Link>;
}
