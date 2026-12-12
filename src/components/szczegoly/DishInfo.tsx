import { DanieZOcena } from "@/types";

interface Props {
  danie: DanieZOcena;
}

export function DishInfo({ danie }: Props) {
  // TODO: opis, składniki, alergeny, dieta
  return <div className="tawerna-szczegoly-info" />;
}
