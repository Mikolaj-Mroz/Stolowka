"use client";

interface Props {
  wybrane: string[];
  onToggle: (tag: string) => void;
}

export function TagPicker(_props: Props) {
  // TODO: klikalne tagi ("duża porcja", "ciepłe"...)
  return <div className="tawerna-tag-picker" />;
}
