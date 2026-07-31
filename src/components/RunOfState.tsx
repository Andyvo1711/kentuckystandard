import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

const SAMPLE_RESULTS = [
  { matchup: "Kentucky vs. Tennessee", result: "Men's Basketball, Final" },
  { matchup: "Louisville vs. Cincinnati", result: "Football, Final" },
  { matchup: "Churchill Downs", result: "Feature Race, Post 5" },
];

interface RunOfStateProps {
  feature: Article;
  supporting: Article[];
}

export default function RunOfState({ feature, supporting }: RunOfStateProps) {
  return (
    <section className="bg-white" aria-labelledby="run-of-state-heading">
      <Link href={`/article/${feature.slug}`} className="group relative block aspect-[3/2] w-full overflow-hidden sm:aspect-[21/9]">
        <SafeImage
          src={feature.image}
          alt={feature.title}
          fill
          sizes="100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-racing-red">Run of State</p>
          <h2 id="run-of-state-heading" className="mt-3 max-w-2xl font-serif text-3xl leading-tight text-cream sm:text-5xl">
            {feature.title}
          </h2>
        </div>
      </Link>

      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_0.8fr]">
          <div className="divide-y divide-fence border-t border-fence">
            {supporting.map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group flex gap-4 py-5 first:pt-0">
                <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden bg-fence sm:w-36">
                  <SafeImage
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="144px"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div>
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-racing-red">
                    {article.location ?? "Kentucky"}
                  </p>
                  <h4 className="mt-1.5 font-serif text-lg leading-snug text-ink transition group-hover:text-racing-red sm:text-xl">
                    {article.title}
                  </h4>
                  <p className="mt-1.5 font-sans text-xs text-muted">{formatDateShort(article.date)}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="border border-ink">
            <div className="border-b border-ink bg-ink px-4 py-2.5">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-cream">
                Results &mdash; Sample Data
              </p>
            </div>
            <ul className="divide-y divide-fence">
              {SAMPLE_RESULTS.map((item) => (
                <li key={item.matchup} className="flex items-center justify-between px-4 py-3 font-sans text-sm">
                  <span className="text-ink">{item.matchup}</span>
                  <span className="text-muted">{item.result}</span>
                </li>
              ))}
            </ul>
            <p className="px-4 py-3 font-sans text-[11px] text-muted">
              Illustrative sample data for demonstration purposes only.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
