import { Review } from "@/types";

/**
 * Seeded reviews "from other players" — loaded on first run
 * so that rankings and rating distributions make sense.
 */
export const seedReviews: Review[] = [
  // Pork cutlet (1)
  { id: "s01", dishId: 1, stars: 5, tags: ["large portion", "crispy"], comment: "Best pork chop on campus!", author: "KnightOfHerbs", date: "2026-12-08" },
  { id: "s02", dishId: 1, stars: 4, tags: ["large portion"], comment: "Solid, but the breading could be thinner.", author: "FireMage", date: "2026-12-09" },
  { id: "s03", dishId: 1, stars: 5, tags: ["warm", "large portion"], comment: "", author: "Scout", date: "2026-12-10" },

  // Tomato soup (2)
  { id: "s04", dishId: 2, stars: 4, tags: ["warm"], comment: "Classic. The cream does the trick.", author: "Alchemist", date: "2026-12-07" },
  { id: "s05", dishId: 2, stars: 3, tags: [], comment: "OK, but too much pasta.", author: "DragonSlayer", date: "2026-12-09" },

  // Chicken broth (3)
  { id: "s06", dishId: 3, stars: 5, tags: ["warm", "homemade taste"], comment: "Tastes like grandma's. Highly recommend.", author: "Paladin", date: "2026-12-08" },
  { id: "s07", dishId: 3, stars: 4, tags: ["warm"], comment: "", author: "Shaman", date: "2026-12-10" },

  // Broccoli cream (4)
  { id: "s08", dishId: 4, stars: 4, tags: ["light"], comment: "Very good, silky smooth.", author: "Druid", date: "2026-12-09" },

  // Borscht (5)
  { id: "s09", dishId: 5, stars: 5, tags: ["warm", "traditional"], comment: "Dumplings perfectly cooked!", author: "Warrior", date: "2026-12-08" },
  { id: "s10", dishId: 5, stars: 4, tags: ["warm"], comment: "", author: "Archer", date: "2026-12-10" },

  // Ruskie pierogi (6)
  { id: "s11", dishId: 6, stars: 5, tags: ["large portion", "homemade taste"], comment: "10 pieces is not enough!", author: "Blacksmith", date: "2026-12-07" },
  { id: "s12", dishId: 6, stars: 5, tags: ["warm"], comment: "", author: "Rogue", date: "2026-12-09" },
  { id: "s13", dishId: 6, stars: 4, tags: [], comment: "Cracklings could be crunchier.", author: "Wizard", date: "2026-12-10" },

  // Pork chop with mash (7)
  { id: "s14", dishId: 7, stars: 5, tags: ["large portion", "warm"], comment: "Mash like a cloud. Amazing.", author: "KnightOfHerbs2", date: "2026-12-08" },
  { id: "s15", dishId: 7, stars: 4, tags: ["large portion"], comment: "", author: "Monk", date: "2026-12-10" },

  // Salmon (8)
  { id: "s16", dishId: 8, stars: 5, tags: ["elegant"], comment: "Did not expect this in a cafeteria. Great.", author: "Navigator", date: "2026-12-09" },
  { id: "s17", dishId: 8, stars: 4, tags: [], comment: "Expensive but worth it.", author: "Merchant", date: "2026-12-10" },

  // Goulash (9)
  { id: "s18", dishId: 9, stars: 4, tags: ["filling"], comment: "Meat melts in your mouth.", author: "Barbarian", date: "2026-12-08" },

  // Greek salad (10)
  { id: "s19", dishId: 10, stars: 4, tags: ["fresh"], comment: "", author: "Wanderer", date: "2026-12-09" },

  // Apple pie (11)
  { id: "s20", dishId: 11, stars: 5, tags: ["sweet"], comment: "Best apple pie in town!", author: "Baker", date: "2026-12-07" },
  { id: "s21", dishId: 11, stars: 4, tags: ["sweet"], comment: "", author: "Guard", date: "2026-12-10" },

  // Panna cotta (12)
  { id: "s22", dishId: 12, stars: 5, tags: ["elegant"], comment: "", author: "Diplomat", date: "2026-12-09" },

  // Coffee (13)
  { id: "s23", dishId: 13, stars: 4, tags: [], comment: "", author: "CoffeeMaster", date: "2026-12-08" },

  // Compote (14)
  { id: "s24", dishId: 14, stars: 3, tags: [], comment: "OK, but not enough fruit.", author: "Herbalist", date: "2026-12-09" },

  // Tea (15)
  { id: "s25", dishId: 15, stars: 4, tags: [], comment: "", author: "Medic", date: "2026-12-10" },
];
