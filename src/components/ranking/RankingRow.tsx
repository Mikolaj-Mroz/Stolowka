import Link from "next/link";
import { DanieZOcena } from "@/types";

interface Props {
  pozycja: number;
  danie: DanieZOcena;
}

export function RankingRow({ pozycja, danie }: Props) {
  // TODO: pozycja, nazwa, ocena → link do E2
  return (
    <div className="tawerna-ranking-wiersz">
      {/* TODO */}
    </div>
  );
}
