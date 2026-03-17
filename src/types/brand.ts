export type Category =
  | "fnb"
  | "coffee"
  | "fashion"
  | "beauty"
  | "chocolate"
  | "lifestyle"
  | "health";

export interface Brand {
  slug: string;
  name: string;
  category: Category;
  description: string;
  website: string;
  tags: string[];
  founded?: number;
  headquartered?: string;
}

export const CATEGORY_LABELS: Record<Category | "all", string> = {
  all: "All",
  fnb: "F&B",
  coffee: "Coffee",
  fashion: "Fashion",
  beauty: "Beauty",
  chocolate: "Chocolate",
  lifestyle: "Lifestyle",
  health: "Health",
};

export const CATEGORY_EMOJIS: Record<Category | "all", string> = {
  all: "🇲🇾",
  fnb: "🍽️",
  coffee: "☕",
  fashion: "👗",
  beauty: "✨",
  chocolate: "🍫",
  lifestyle: "🌿",
  health: "💊",
};
