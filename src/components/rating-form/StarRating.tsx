"use client";

interface Props {
  value: number;
  onChange: (v: number) => void;
}

export function StarRating(_props: Props) {
  // TODO: 1-5 star picker
  return <div className="tavern-star-rating" />;
}
