import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface WellKeptProps {
  feature: Article;
  supporting: Article[];
}

export default function WellKept({ feature, supporting }: WellKeptProps) {
  return (
    <section className="bg-cream" aria-labelledby="well-kept-heading">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <h2 id="well-kept-heading" className="font-serif text-3xl text-ink sm:text-4xl">
          Well Kept
        </h2>
        <p className="mt-2 font-sans text-sm uppercase tracking-[0.14em] text-muted">
          Beauty, care, and service standards close to home.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[0.75fr_1fr] lg:gap-14">
          <Link href={`/article/${feature.slug}`} className="group block">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-fence">
              <SafeImage
                src={feature.image}
                alt={feature.title}
                fill
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bluegrass">
              {feature.location ?? "Statewide"}
            </p>
            <h3 className="mt-2 font-serif text-2xl leading-tight text-ink transition group-hover:text-bluegrass">
              {feature.title}
            </h3>
            <p className="mt-2 font-sans text-sm leading-relaxed text-ink/70">{feature.excerpt}</p>
          </Link>

          <div className="flex flex-col">
            {supporting.map((article) => (
              <Link
                key={article.slug}
                href={`/article/${article.slug}`}
                className="group flex items-center justify-between gap-4 border-t border-bluegrass/25 py-5 last:border-b last:border-bluegrass/25"
              >
                <div>
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-bluegrass">
                    {article.location ?? "Kentucky"}
                  </p>
                  <h4 className="mt-1.5 font-serif text-xl leading-snug text-ink transition group-hover:text-bluegrass">
                    {article.title}
                  </h4>
                </div>
                <span className="shrink-0 font-sans text-xs text-muted">{formatDateShort(article.date)}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
