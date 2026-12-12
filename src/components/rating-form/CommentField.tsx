"use client";

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export function CommentField(_props: Props) {
  // TODO: optional comment + inline validation
  return <div className="tavern-comment" />;
}
