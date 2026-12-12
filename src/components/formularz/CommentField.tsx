"use client";

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export function CommentField(_props: Props) {
  // TODO: opcjonalny komentarz + walidacja inline
  return <div className="tawerna-komentarz" />;
}
