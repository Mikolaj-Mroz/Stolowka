import { DishWithRating } from "@/types";

interface Props {
  position: number;
  dish: DishWithRating;
}

export function RankingRow({ position, dish }: Props) {
  // TODO: position, name, rating → link to E2
  return (
    <div className="tavern-ranking-row">
      {/* TODO */}
    </div>
  );
}
