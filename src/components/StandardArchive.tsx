import Link from "next/link";
import { getPrimaryNavItems } from "@/lib/categories";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

const REGIONAL_ARCHIVE_LINKS = [
  { label: "Louisville", slug: "louisville" },
  { label: "Lexington", slug: "lexington" },
  { label: "Frankfort", slug: "frankfort" },
  { label: "Bowling Green", slug: "bowling-green" },
  { label: "Owensboro", slug: "owensboro" },
  { label: "Covington", slug: "covington" },
  { label: "Northern Kentucky", slug: "northern-kentucky" },
  { label: "Central Kentucky", slug: "central-kentucky" },
  { label: "Western Kentucky", slug: "western-kentucky" },
  { label: "Eastern Kentucky", slug: "eastern-kentucky" },
  { label: "Appalachian Kentucky", slug: "appalachian-kentucky" },
  { label: "Bluegrass Region", slug: "bluegrass-region" },
  { label: "Rural Kentucky", slug: "rural-kentucky" },
];

interface StandardArchiveProps {
  recent: Article[];
}

export default function StandardArchive({ recent }: StandardArchiveProps) {
  const navItems = getPrimaryNavItems();

  return (
    <section className="bg-white" aria-labelledby="standard-archive-heading">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink pb-4">
          <div>
            <h2 id="standard-archive-heading" className="font-serif text-3xl text-ink sm:text-4xl">
              The Standard Archive
            </h2>
            <p className="mt-1 font-sans text-sm text-muted">More stories from across the Commonwealth.</p>
          </div>
          <Link
            href="/archive"
            className="font-sans text-sm font-semibold uppercase tracking-[0.1em] text-racing-red transition hover:text-bluegrass"
          >
            View All Stories &rarr;
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.4fr]">
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 lg:grid-cols-2">
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-bluegrass">Sections</p>
              <ul className="mt-3 flex flex-col gap-2">
                <li>
                  <Link href="/category/kentucky" className="font-sans text-sm text-ink/80 transition hover:text-bluegrass">
                    Kentucky
                  </Link>
                </li>
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="font-sans text-sm text-ink/80 transition hover:text-bluegrass">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-bluegrass">Regions</p>
              <ul className="mt-3 flex flex-col gap-2">
                {REGIONAL_ARCHIVE_LINKS.map((region) => (
                  <li key={region.slug}>
                    <Link href={`/local/${region.slug}`} className="font-sans text-sm text-ink/80 transition hover:text-bluegrass">
                      {region.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="divide-y divide-fence border-t border-fence">
            {recent.map((article) => (
              <Link
                key={article.slug}
                href={`/article/${article.slug}`}
                className="group flex items-center justify-between gap-4 py-4"
              >
                <h4 className="font-serif text-lg leading-snug text-ink transition group-hover:text-bluegrass">
                  {article.title}
                </h4>
                <span className="shrink-0 font-sans text-xs text-muted">{formatDateShort(article.date)}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
