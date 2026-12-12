export type Diet = "vegetarian" | "vegan" | "gluten-free";

export type Allergen = "gluten" | "dairy" | "eggs" | "nuts" | "soy" | "fish";

export interface Dish {
  id: number;
  name: string;
  description: string;
  price: number; // in groszy (gil)
  category: DishCategory;
  diet: Diet[];
  allergens: Allergen[];
  ingredients: string[];
  image?: string;
}

export type DishCategory = "soup" | "main_course" | "dessert" | "drink";

export interface Review {
  id: string;
  dishId: number;
  stars: number; // 1-5
  tags: string[];
  comment?: string;
  author: string;
  date: string; // ISO date
}

export interface DishWithRating extends Dish {
  avgRating: number | null;
  reviewCount: number;
}
