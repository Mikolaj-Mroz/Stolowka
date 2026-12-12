"use client";

interface Props {
  activeDiets: string[];
  activeAllergens: string[];
  onToggleDiet: (d: string) => void;
  onToggleAllergen: (a: string) => void;
  onReset: () => void;
}

export function FilterBar(_props: Props) {
  // TODO: diet + allergen filters, reset button
  return <div className="tavern-filters" />;
}
