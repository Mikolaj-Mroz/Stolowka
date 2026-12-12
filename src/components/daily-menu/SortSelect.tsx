"use client";

interface Props {
  current: "rating" | "price";
  onChange: (sort: "rating" | "price") => void;
}

export function SortSelect(_props: Props) {
  // TODO: sort select (by rating / by price)
  return <div className="tavern-sort" />;
}
