"use client";

interface Props {
  aktualne: "ocena" | "cena";
  onChange: (sort: "ocena" | "cena") => void;
}

export function SortSelect(_props: Props) {
  // TODO: select sortowania (po ocenie / po cenie)
  return <div className="tawerna-sort" />;
}
