import { getCategoryMeta } from "@/lib/categories";

interface KickerProps {
  category?: string;
  location?: string;
  className?: string;
  tone?: "bluegrass" | "red" | "light";
}

const TONE_CLASSES: Record<NonNullable<KickerProps["tone"]>, string> = {
  bluegrass: "text-bluegrass",
  red: "text-racing-red",
  light: "text-cream",
};

export default function Kicker({ category, location, className, tone = "bluegrass" }: KickerProps) {
  const meta = getCategoryMeta(category);
  if (!meta) return null;

  return (
    <p
      className={`flex items-center gap-2 font-sans text-xs font-semibold tracking-[0.16em] uppercase ${TONE_CLASSES[tone]} ${className ?? ""}`}
    >
      <span>{meta.editorialLabel}</span>
      {location ? (
        <>
          <span aria-hidden="true" className="opacity-60">
            /
          </span>
          <span className={tone === "light" ? "text-cream/60" : "text-muted"}>{location}</span>
        </>
      ) : null}
    </p>
  );
}
