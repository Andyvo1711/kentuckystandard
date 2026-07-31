import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

const REGIONAL_INDEX = [
  { label: "Louisville", slug: "louisville" },
  { label: "Lexington", slug: "lexington" },
  { label: "Northern Kentucky", slug: "northern-kentucky" },
  { label: "Central Kentucky", slug: "central-kentucky" },
  { label: "Western Kentucky", slug: "western-kentucky" },
  { label: "Eastern Kentucky", slug: "eastern-kentucky" },
  { label: "Appalachian Kentucky", slug: "appalachian-kentucky" },
  { label: "Bluegrass Region", slug: "bluegrass-region" },
];

interface AcrossCommonwealthProps {
  feature: Article;
  reports: Article[];
}

export default function AcrossCommonwealth({ feature, reports }: AcrossCommonwealthProps) {
  return (
    <section className="bg-white" aria-labelledby="across-commonwealth-heading">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <h2 id="across-commonwealth-heading" className="font-serif text-3xl text-ink sm:text-4xl">
          Across the Commonwealth
        </h2>
        <p className="mt-2 font-sans text-sm uppercase tracking-[0.14em] text-muted">
          One state. Many distinct communities.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.4fr]">
          <nav aria-label="Regional index" className="border-y border-ink py-2">
            <ul>
              {REGIONAL_INDEX.map((region) => (
                <li key={region.slug} className="border-b border-fence last:border-b-0">
                  <Link
                    href={`/local/${region.slug}`}
                    className="flex items-center justify-between py-3 font-sans text-sm font-semibold uppercase tracking-[0.1em] text-ink transition hover:text-racing-red"
                  >
                    {region.label}
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <Link href={`/article/${feature.slug}`} className="group block">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-fence">
                <SafeImage
                  src={feature.image}
                  alt={feature.title}
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <p className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bluegrass">
                {feature.location ?? "Statewide"}
              </p>
              <h3 className="mt-2 font-serif text-2xl leading-tight text-ink transition group-hover:text-bluegrass sm:text-3xl">
                {feature.title}
              </h3>
              <p className="mt-2 max-w-xl font-sans text-sm leading-relaxed text-ink/70">{feature.excerpt}</p>
            </Link>

            <div className="mt-8 divide-y divide-fence border-t border-fence">
              {reports.map((article) => (
                <Link
                  key={article.slug}
                  href={`/article/${article.slug}`}
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <div>
                    <p className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-bluegrass">
                      {article.location ?? "Statewide"}
                    </p>
                    <h4 className="mt-1 font-serif text-lg leading-snug text-ink transition group-hover:text-bluegrass">
                      {article.title}
                    </h4>
                  </div>
                  <span className="shrink-0 font-sans text-xs text-muted">{formatDateShort(article.date)}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
