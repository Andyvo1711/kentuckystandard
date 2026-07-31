import { CATEGORIES, type Category } from "@/types/article";
import { normalizeSlug } from "@/lib/utils";

interface CategoryMeta {
  slug: Category;
  label: string;
  editorialLabel: string;
  description: string;
  intro: string;
}

const CATEGORY_META: Record<Category, CategoryMeta> = {
  kentucky: {
    slug: "kentucky",
    label: "Kentucky",
    editorialLabel: "Kentucky",
    description:
      "Statewide reporting on the people, places, and decisions shaping the Commonwealth — from Frankfort to the smallest rural county.",
    intro: "One state. Many distinct communities.",
  },
  politics: {
    slug: "politics",
    label: "Politics",
    editorialLabel: "Politics",
    description:
      "Legislative coverage, policy analysis, and government accountability reporting from Frankfort and beyond.",
    intro: "The decisions shaping how Kentucky governs itself.",
  },
  business: {
    slug: "business",
    label: "Business",
    editorialLabel: "Main Street",
    description:
      "Kentucky's economy is built one employer, neighborhood, and small business at a time.",
    intro: "Kentucky's economy is built one employer, neighborhood, and small business at a time.",
  },
  technology: {
    slug: "technology",
    label: "Technology",
    editorialLabel: "Technology",
    description:
      "Startups, automation, logistics technology, and the tools reshaping how Kentucky works and builds.",
    intro: "Where Kentucky's traditional industries meet new tools.",
  },
  travel: {
    slug: "travel",
    label: "Travel",
    editorialLabel: "Travel",
    description:
      "An editorial journal of Kentucky beyond the postcard — back roads, small towns, and statewide discoveries.",
    intro: "Kentucky, mile by mile.",
  },
  "food-culture": {
    slug: "food-culture",
    label: "Food & Culture",
    editorialLabel: "Bourbon & Table",
    description:
      "Restaurants, chefs, producers, and the hospitality shaping Kentucky's tables, from bourbon country to the mountains.",
    intro: "Restaurants, producers, and the hospitality that defines a table.",
  },
  "beauty-wellness": {
    slug: "beauty-wellness",
    label: "Beauty & Wellness",
    editorialLabel: "Well Kept",
    description:
      "Beauty, care, and service standards close to home — consumer-focused reporting on Kentucky's beauty and wellness businesses.",
    intro: "Beauty, care, and service standards close to home.",
  },
  sports: {
    slug: "sports",
    label: "Sports",
    editorialLabel: "Run of State",
    description:
      "Professional, collegiate, high school, and community athletics from across the Commonwealth.",
    intro: "The Commonwealth in motion, on the field and off it.",
  },
  culture: {
    slug: "culture",
    label: "Culture",
    editorialLabel: "Kentucky After Hours",
    description:
      "Music, arts, festivals, and the creators building Kentucky's cultural life after the sun goes down.",
    intro: "Music, arts, and the creators shaping Kentucky's night.",
  },
  opinion: {
    slug: "opinion",
    label: "Opinion",
    editorialLabel: "The Long Read",
    description: "Editorials, analysis, and guest essays on the issues defining Kentucky's future.",
    intro: "Essays, analysis, and community voices.",
  },
};

export function getAllCategories(): CategoryMeta[] {
  return CATEGORIES.map((slug) => CATEGORY_META[slug]);
}

export function isCategory(value: unknown): value is Category {
  return typeof value === "string" && (CATEGORIES as readonly string[]).includes(value);
}

export function normalizeCategorySlug(value: unknown): Category | null {
  const normalized = normalizeSlug(value);
  return isCategory(normalized) ? normalized : null;
}

export function getCategoryMeta(slug: unknown): CategoryMeta | null {
  const category = normalizeCategorySlug(slug);
  return category ? CATEGORY_META[category] : null;
}

export interface NavItem {
  label: string;
  href: string;
}

const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Kentucky", href: "/category/kentucky" },
  { label: "Politics", href: "/category/politics" },
  { label: "Main Street", href: "/category/business" },
  { label: "Travel", href: "/category/travel" },
  { label: "Bourbon & Table", href: "/category/food-culture" },
  { label: "Well Kept", href: "/category/beauty-wellness" },
  { label: "Sports", href: "/category/sports" },
  { label: "Culture", href: "/category/culture" },
  { label: "The Long Read", href: "/category/opinion" },
];

export function getPrimaryNavItems(): NavItem[] {
  return PRIMARY_NAV_ITEMS;
}
