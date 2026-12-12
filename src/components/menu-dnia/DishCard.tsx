import Link from "next/link";
import { DanieZOcena } from "@/types";

interface Props {
  danie: DanieZOcena;
}

export function DishCard({ danie }: Props) {
  // TODO: karta dania — zdjęcie, nazwa, cena (gil), gwiazdki → link do E2
  return (
    <Link href={`/dania/${danie.id}`} className="tawerna-karta">
      {/* TODO */}
    </Link>
  );
}
