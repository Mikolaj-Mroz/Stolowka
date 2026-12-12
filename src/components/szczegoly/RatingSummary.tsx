interface Props {
  srednia: number | null;
  liczbaOcen: number;
}

export function RatingSummary(_props: Props) {
  // TODO: średnia + rozkład gwiazdek (paski 1-5)
  return <div className="tawerna-rating-summary" />;
}
