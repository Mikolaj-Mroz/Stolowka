"use client";

interface Props {
  selected: string[];
  onToggle: (tag: string) => void;
}

export function TagPicker(_props: Props) {
  // TODO: clickable tags ("large portion", "warm"...)
  return <div className="tavern-tag-picker" />;
}
