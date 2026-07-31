import Link from "next/link";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface PoliticsSectionProps {
  lead: Article;
  supporting: Article[];
  briefTitle?: string;
  briefBody?: string;
}

export default function PoliticsSection({ lead, supporting, briefTitle, briefBody }: PoliticsSectionProps) {
  return (
    <section className="bg-white" aria-labelledby="politics-heading">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <h2 id="politics-heading" className="font-serif text-3xl text-ink sm:text-4xl">
          Politics
        </h2>
        <p className="mt-2 font-sans text-sm uppercase tracking-[0.14em] text-muted">
          The decisions shaping how Kentucky governs itself.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-12 border-t border-ink pt-10 lg:grid-cols-[1.2fr_1fr]">
          <Link href={`/article/${lead.slug}`} className="group block">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bluegrass">
              {lead.location ?? "Frankfort"}
            </p>
            <h3 className="mt-3 font-serif text-3xl leading-tight text-ink transition group-hover:text-bluegrass sm:text-4xl">
              {lead.title}
            </h3>
            <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-ink/70">{lead.excerpt}</p>
            <p className="mt-4 font-sans text-xs text-muted">
              {lead.author} &middot; {formatDateShort(lead.date)} &middot; {lead.readingTime} min read
            </p>
          </Link>

          <div className="flex flex-col gap-6">
            <div className="divide-y divide-fence border-t border-fence">
              {supporting.map((article) => (
                <Link key={article.slug} href={`/article/${article.slug}`} className="group block py-4 first:pt-0">
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-bluegrass">
                    {article.location ?? "Kentucky"}
                  </p>
                  <h4 className="mt-1.5 font-serif text-lg leading-snug text-ink transition group-hover:text-bluegrass">
                    {article.title}
                  </h4>
                </Link>
              ))}
            </div>

            {briefTitle && briefBody ? (
              <div className="border-l-2 border-racing-red pl-4">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-racing-red">
                  Policy Brief
                </p>
                <p className="mt-1 font-serif text-lg text-ink">{briefTitle}</p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-ink/70">{briefBody}</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
