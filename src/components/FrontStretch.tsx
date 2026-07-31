import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import Kicker from "@/components/Kicker";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface FrontStretchProps {
  lead: Article;
  supporting: Article[];
  developing?: Article;
}

export default function FrontStretch({ lead, supporting, developing }: FrontStretchProps) {
  return (
    <section className="bg-paper" aria-labelledby="front-stretch-heading">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-10 flex items-baseline justify-between border-b border-ink pb-4">
          <h2 id="front-stretch-heading" className="font-serif text-3xl text-ink sm:text-4xl">
            The Front Stretch
          </h2>
          <span className="hidden font-sans text-xs uppercase tracking-[0.16em] text-muted sm:block">
            Top Stories
          </span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          <Link href={`/article/${lead.slug}`} className="group block">
            <div className="flex items-start gap-4">
              <span className="font-serif text-4xl text-racing-red sm:text-5xl">01</span>
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-fence">
                <SafeImage
                  src={lead.image}
                  alt={lead.title}
                  fill
                  priority
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
            </div>
            <div className="mt-4 border-t border-fence pt-4">
              <Kicker category={lead.category} location={lead.location} />
              <h3 className="mt-2 font-serif text-3xl leading-tight text-ink transition group-hover:text-bluegrass sm:text-4xl">
                {lead.title}
              </h3>
              <p className="mt-3 max-w-xl font-sans text-base leading-relaxed text-ink/70">{lead.excerpt}</p>
              <p className="mt-3 font-sans text-xs text-ink/50">
                {lead.author} &middot; {formatDateShort(lead.date)}
              </p>
            </div>
          </Link>

          <div>
            <div className="divide-y divide-fence border-t border-fence">
              {supporting.map((article, index) => (
                <Link key={article.slug} href={`/article/${article.slug}`} className="group flex gap-4 py-5 first:pt-0">
                  <span className="font-serif text-2xl text-ink/30">{String(index + 2).padStart(2, "0")}</span>
                  <div>
                    <Kicker category={article.category} location={article.location} />
                    <h3 className="mt-1.5 font-serif text-lg leading-snug text-ink transition group-hover:text-bluegrass">
                      {article.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>

            {developing ? (
              <div className="mt-8 border border-racing-red/40 p-5">
                <p className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-racing-red">
                  <span aria-hidden="true" className="live-dot h-1.5 w-1.5 rounded-full bg-racing-red" />
                  Developing
                </p>
                <h4 className="mt-2 font-serif text-xl leading-snug text-ink">
                  <Link href={`/article/${developing.slug}`} className="transition hover:text-bluegrass">
                    {developing.title}
                  </Link>
                </h4>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
