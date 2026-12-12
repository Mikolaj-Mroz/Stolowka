import { DishWithRating } from "@/types";

interface Props {
  dish: DishWithRating;
}

export function DishInfo({ dish }: Props) {
  // TODO: description, ingredients, allergens, diet
  return <div className="tavern-dish-info" />;
}
