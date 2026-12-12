"use client";

interface Props {
  value: number;
  onChange: (v: number) => void;
}

export function StarRating(_props: Props) {
  // TODO: picker 1-5 gwiazdek
  return <div className="tawerna-star-rating" />;
}
