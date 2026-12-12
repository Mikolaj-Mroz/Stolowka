"use client";

interface Props {
  aktywnaDieta: string[];
  aktywneAlergeny: string[];
  onToggleDieta: (d: string) => void;
  onToggleAlergen: (a: string) => void;
  onReset: () => void;
}

export function FilterBar(_props: Props) {
  // TODO: filtry diety + alergeny, przycisk resetu
  return <div className="tawerna-filtry" />;
}
