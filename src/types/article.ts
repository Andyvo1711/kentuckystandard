export const CATEGORIES = [
  "kentucky",
  "politics",
  "business",
  "technology",
  "travel",
  "food-culture",
  "beauty-wellness",
  "sports",
  "culture",
  "opinion",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const LOCATIONS = [
  "louisville",
  "lexington",
  "frankfort",
  "bowling-green",
  "owensboro",
  "covington",
  "northern-kentucky",
  "central-kentucky",
  "western-kentucky",
  "eastern-kentucky",
  "appalachian-kentucky",
  "bluegrass-region",
  "rural-kentucky",
] as const;

export type Location = (typeof LOCATIONS)[number];

export interface ArticleFrontmatter {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  author: string;
  authorRole?: string;
  category: Category;
  location?: string;
  image?: string;
  featured?: boolean;
  breaking?: boolean;
  tags?: string[];
}

export interface Article extends ArticleFrontmatter {
  content: string;
  readingTime: number;
  hasValidDate: boolean;
}

export interface ArticleSummary extends ArticleFrontmatter {
  readingTime: number;
  hasValidDate: boolean;
}
