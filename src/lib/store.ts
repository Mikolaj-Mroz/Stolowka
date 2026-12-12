import { Review, DishWithRating } from "@/types";
import { dishes } from "@/data/dishes";
import { seedReviews } from "@/data/reviews-seed";

const STORAGE_KEY = "stolowka_reviews";
const SEED_FLAG = "stolowka_seeded_v1";

/**
 * Get all reviews (seed + user) from localStorage.
 */
export function getReviews(): Review[] {
  if (typeof window === "undefined") return seedReviews;

  // First run — seed the data
  const seeded = localStorage.getItem(SEED_FLAG);
  if (!seeded) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedReviews));
    localStorage.setItem(SEED_FLAG, "true");
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Review[]) : seedReviews;
  } catch {
    return seedReviews;
  }
}

/**
 * Add a new review to localStorage.
 */
export function addReview(review: Omit<Review, "id" | "date">): Review {
  const all = getReviews();
  const fullReview: Review = {
    ...review,
    id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    date: new Date().toISOString(),
  };
  const updated = [...all, fullReview];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return fullReview;
}

/**
 * Remove a review (undo).
 */
export function removeReview(id: string): void {
  const all = getReviews().filter((r) => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

/**
 * Returns dishes with computed average rating.
 */
export function getDishesWithRatings(): DishWithRating[] {
  const reviews = getReviews();
  return dishes.map((d) => {
    const dishReviews = reviews.filter((r) => r.dishId === d.id);
    const avg =
      dishReviews.length > 0
        ? dishReviews.reduce((sum, r) => sum + r.stars, 0) / dishReviews.length
        : null;
    return { ...d, avgRating: avg, reviewCount: dishReviews.length };
  });
}

/**
 * Returns ranking (sorted by average rating, then by review count).
 */
export function getRanking(): DishWithRating[] {
  return getDishesWithRatings()
    .filter((d) => d.avgRating !== null)
    .sort((a, b) => {
      const diff = (b.avgRating ?? 0) - (a.avgRating ?? 0);
      if (diff !== 0) return diff;
      return b.reviewCount - a.reviewCount;
    });
}

/**
 * Returns reviews for a specific dish.
 */
export function getReviewsForDish(dishId: number): Review[] {
  return getReviews().filter((r) => r.dishId === dishId);
}
