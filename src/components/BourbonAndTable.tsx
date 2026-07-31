import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface BourbonAndTableProps {
  feature: Article;
  guide?: Article;
  producer?: Article;
  compact: Article[];
}

export default function BourbonAndTable({ feature, guide, producer, compact }: BourbonAndTableProps) {
  return (
    <section className="bg-white" aria-labelledby="bourbon-table-heading">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <h2 id="bourbon-table-heading" className="font-serif text-3xl italic text-ink sm:text-4xl">
          Bourbon &amp; Table
        </h2>
        <p className="mt-2 font-sans text-sm uppercase tracking-[0.14em] text-muted">
          Restaurants, producers, and the hospitality that defines a table.
        </p>

        <Link href={`/article/${feature.slug}`} className="group mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-fence">
            <SafeImage
              src={feature.image}
              alt={feature.title}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          </div>
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bourbon">
              {feature.location ?? "Statewide"}
            </p>
            <h3 className="mt-3 font-serif text-3xl leading-tight text-ink transition group-hover:text-bourbon sm:text-4xl">
              {feature.title}
            </h3>
            <p className="mt-4 max-w-lg font-serif text-lg leading-relaxed text-ink-soft">{feature.excerpt}</p>
          </div>
        </Link>

        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {guide ? (
            <Link href={`/article/${guide.slug}`} className="group block">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-bourbon">Travel Guide</p>
              <h4 className="mt-2 font-serif text-xl leading-snug text-ink transition group-hover:text-bourbon">
                {guide.title}
              </h4>
              <p className="mt-2 font-sans text-xs text-muted">{formatDateShort(guide.date)}</p>
            </Link>
          ) : null}
          {producer ? (
            <Link href={`/article/${producer.slug}`} className="group block">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-bourbon">
                Producer Profile
              </p>
              <h4 className="mt-2 font-serif text-xl leading-snug text-ink transition group-hover:text-bourbon">
                {producer.title}
              </h4>
              <p className="mt-2 font-sans text-xs text-muted">{formatDateShort(producer.date)}</p>
            </Link>
          ) : null}
          {compact.map((article) => (
            <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-bourbon">Culture</p>
              <h4 className="mt-2 font-serif text-xl leading-snug text-ink transition group-hover:text-bourbon">
                {article.title}
              </h4>
              <p className="mt-2 font-sans text-xs text-muted">{formatDateShort(article.date)}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
