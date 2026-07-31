import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

const LEDGER_LABELS = ["Work & Jobs", "Housing", "Manufacturing", "Small Business", "Technology"];

interface MainStreetProps {
  profile: Article;
  supporting: Article[];
  spotlight?: Article;
}

export default function MainStreet({ profile, supporting, spotlight }: MainStreetProps) {
  return (
    <section className="bg-cream" aria-labelledby="main-street-heading">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink pb-4">
          <h2 id="main-street-heading" className="font-serif text-3xl text-ink sm:text-4xl">
            Main Street
          </h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
            {LEDGER_LABELS.map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        </div>
        <p className="mt-3 max-w-xl font-sans text-sm text-ink-soft">
          Kentucky&rsquo;s economy is built one employer, neighborhood, and small business at a time.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Link href={`/article/${profile.slug}`} className="group block">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-fence">
              <SafeImage
                src={profile.image}
                alt={profile.title}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bluegrass">
              {profile.location ?? "Statewide"}
            </p>
            <h3 className="mt-2 font-serif text-2xl leading-tight text-ink transition group-hover:text-bluegrass sm:text-3xl">
              {profile.title}
            </h3>
            <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-ink/70">{profile.excerpt}</p>
          </Link>

          <div className="flex flex-col gap-8">
            <table className="w-full border-collapse font-sans text-sm">
              <tbody className="divide-y divide-fence">
                {supporting.map((article) => (
                  <tr key={article.slug}>
                    <td className="w-24 py-3 align-top text-xs text-muted">{formatDateShort(article.date)}</td>
                    <td className="py-3 align-top">
                      <Link href={`/article/${article.slug}`} className="font-serif text-lg leading-snug text-ink transition hover:text-bluegrass">
                        {article.title}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {spotlight ? (
              <div className="border border-bluegrass/30 p-5">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-bluegrass">
                  Small Business Spotlight
                </p>
                <h4 className="mt-2 font-serif text-xl leading-snug text-ink">
                  <Link href={`/article/${spotlight.slug}`} className="transition hover:text-bluegrass">
                    {spotlight.title}
                  </Link>
                </h4>
                <p className="mt-2 font-sans text-sm leading-relaxed text-ink/70">{spotlight.excerpt}</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
