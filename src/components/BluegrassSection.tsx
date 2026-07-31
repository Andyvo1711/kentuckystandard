import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface BluegrassSectionProps {
  feature: Article;
  supporting: Article[];
}

export default function BluegrassSection({ feature, supporting }: BluegrassSectionProps) {
  return (
    <section className="bg-cream" aria-labelledby="bluegrass-heading">
      <Link href={`/article/${feature.slug}`} className="group relative block aspect-[21/9] w-full overflow-hidden">
        <SafeImage
          src={feature.image}
          alt={feature.title}
          fill
          sizes="100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bluegrass-dark/80 via-bluegrass-dark/10 to-transparent" />
      </Link>

      <div className="fence-divider" aria-hidden="true" />

      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 bg-bluegrass" aria-hidden="true" />
          <h2 id="bluegrass-heading" className="font-serif text-3xl text-ink sm:text-4xl">
            Bluegrass
          </h2>
        </div>
        <p className="mt-2 max-w-xl font-sans text-sm uppercase tracking-[0.14em] text-muted">
          The land remains one of Kentucky&rsquo;s most powerful institutions.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1fr]">
          <Link href={`/article/${feature.slug}`} className="group block border border-fence p-6">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bluegrass">
              {feature.location ?? "Bluegrass Region"}
            </p>
            <h3 className="mt-3 font-serif text-2xl leading-tight text-ink transition group-hover:text-bluegrass sm:text-3xl">
              {feature.title}
            </h3>
            <p className="mt-3 font-sans text-sm leading-relaxed text-ink/70">{feature.excerpt}</p>
          </Link>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1">
            {supporting.map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block border border-fence">
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-fence">
                  <SafeImage
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-serif text-lg leading-snug text-ink transition group-hover:text-bluegrass">
                    {article.title}
                  </h4>
                  <p className="mt-2 font-sans text-xs text-muted">{formatDateShort(article.date)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
