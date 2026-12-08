export function normalizeSlug(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function normalizeTag(value: unknown): string {
  return normalizeSlug(value);
}

export function normalizeTags(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of value) {
    const normalized = normalizeTag(raw);
    if (normalized && !seen.has(normalized)) {
      seen.add(normalized);
      result.push(normalized);
    }
  }
  return result;
}

export function tagLabel(tag: string): string {
  return tag
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function calculateReadingTime(content: unknown): number {
  if (typeof content !== "string" || content.trim() === "") return 1;
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export function safeString(value: unknown, fallback = ""): string {
  return typeof value === "string" && value.trim() !== "" ? value : fallback;
}

export function safeExcerpt(value: unknown, fallback = "Read the full story on Kentucky Standard."): string {
  return safeString(value, fallback);
}

export function safeAuthor(value: unknown, fallback = "Kentucky Standard Staff"): string {
  return safeString(value, fallback);
}

const PLACEHOLDER_IMAGE = "/placeholder-image.svg";
const ALLOWED_IMAGE_HOSTS = ["images.unsplash.com"];

export function getSafeImage(value: unknown): { src: string; isPlaceholder: boolean } {
  if (typeof value !== "string" || value.trim() === "") {
    return { src: PLACEHOLDER_IMAGE, isPlaceholder: true };
  }
  // Images committed to public/images are safe to serve directly.
  if (value.startsWith("/images/")) {
    return { src: value, isPlaceholder: false };
  }
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && ALLOWED_IMAGE_HOSTS.includes(url.hostname)) {
      return { src: value, isPlaceholder: false };
    }
  } catch {
    return { src: PLACEHOLDER_IMAGE, isPlaceholder: true };
  }
  return { src: PLACEHOLDER_IMAGE, isPlaceholder: true };
}

export function dedupeBy<T>(items: T[], keyFn: (item: T) => string): T[] {
  const seen = new Set<string>();
  const result: T[] = [];
  for (const item of items) {
    const key = keyFn(item);
    if (!seen.has(key)) {
      seen.add(key);
      result.push(item);
    }
  }
  return result;
}
