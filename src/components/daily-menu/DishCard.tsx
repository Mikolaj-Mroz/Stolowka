import Link from "next/link";
import { DishWithRating } from "@/types";

interface Props {
  dish: DishWithRating;
}

export function DishCard({ dish }: Props) {
  // TODO: dish card — image, name, price (gil), stars → link to E2
  return (
    <Link href={`/dishes/${dish.id}`} className="tavern-card">
      {/* TODO */}
    </Link>
  );
}
