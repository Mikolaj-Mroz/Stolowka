// E2 — Dish details
interface Props {
  params: Promise<{ id: string }>;
}

export default function DishDetailsPage(_props: Props) {
  // TODO: DishInfo + RatingSummary + CommentList + link to E3
  return <main className="tavern-page" />;
}
