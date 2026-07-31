import Link from "next/link";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface LongReadProps {
  lead: Article;
  supporting: Article[];
}

export default function LongRead({ lead, supporting }: LongReadProps) {
  return (
    <section className="bg-paper" aria-labelledby="long-read-heading">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <h2 id="long-read-heading" className="font-serif text-3xl text-ink sm:text-4xl">
          The Long Read
        </h2>
        <p className="mt-2 font-sans text-sm uppercase tracking-[0.14em] text-muted">
          Essays, analysis, and community voices.
        </p>

        <div className="mx-auto mt-12 max-w-2xl text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-racing-red">Essay</p>
          <h3 className="mt-4">
            <Link
              href={`/article/${lead.slug}`}
              className="font-serif text-3xl italic leading-tight text-ink transition hover:text-bluegrass sm:text-5xl"
            >
              {lead.title}
            </Link>
          </h3>
          <p className="mx-auto mt-5 max-w-xl font-sans text-base leading-relaxed text-ink/70">{lead.excerpt}</p>
          <p className="mt-5 font-sans text-xs text-muted">
            {lead.author}
            {lead.authorRole ? `, ${lead.authorRole}` : ""} &middot; {formatDateShort(lead.date)} &middot;{" "}
            {lead.readingTime} min read
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-x-10 gap-y-8 border-t border-fence pt-10 sm:grid-cols-3">
          {supporting.map((article) => (
            <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
              <h4 className="font-serif text-lg italic leading-snug text-ink transition group-hover:text-bluegrass">
                {article.title}
              </h4>
              <p className="mt-2 font-sans text-xs text-muted">
                {article.author}
                {article.authorRole ? `, ${article.authorRole}` : ""} &middot; {formatDateShort(article.date)}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
