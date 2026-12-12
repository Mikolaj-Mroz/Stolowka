interface Props {
  average: number | null;
  reviewCount: number;
}

export function RatingSummary(_props: Props) {
  // TODO: average + star distribution (bars 1-5)
  return <div className="tavern-rating-summary" />;
}
