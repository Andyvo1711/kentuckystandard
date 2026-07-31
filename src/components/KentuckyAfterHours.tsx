import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import type { Article } from "@/types/article";

interface CalendarItem {
  date: string;
  event: string;
  location: string;
}

const CULTURAL_CALENDAR: CalendarItem[] = [
  { date: "Aug 8", event: "Waterfront Wednesday concert series", location: "Louisville" },
  { date: "Aug 14", event: "Woodland Art Fair", location: "Lexington" },
  { date: "Aug 22", event: "Gallery Hop", location: "Louisville" },
  { date: "Sep 5", event: "Regional Theater Opening Weekend", location: "Bowling Green" },
];

interface KentuckyAfterHoursProps {
  feature: Article;
  landscape: Article[];
}

export default function KentuckyAfterHours({ feature, landscape }: KentuckyAfterHoursProps) {
  return (
    <section className="bg-bluegrass-dark" aria-labelledby="after-hours-heading">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <h2 id="after-hours-heading" className="font-serif text-3xl text-cream sm:text-4xl">
          Kentucky After Hours
        </h2>
        <p className="mt-2 font-sans text-sm uppercase tracking-[0.14em] text-cream/50">
          Music, arts, and the creators shaping Kentucky&rsquo;s night.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[0.7fr_1fr_0.8fr]">
          <Link href={`/article/${feature.slug}`} className="group block">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-bluegrass">
              <SafeImage
                src={feature.image}
                alt={feature.title}
                fill
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bourbon">
              {feature.location ?? "Kentucky"}
            </p>
            <h3 className="mt-2 font-serif text-2xl leading-tight text-cream transition group-hover:text-bourbon">
              {feature.title}
            </h3>
          </Link>

          <div className="flex flex-col gap-8">
            {landscape.map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-bluegrass">
                  <SafeImage
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(min-width: 1024px) 35vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <h4 className="mt-3 font-serif text-xl leading-snug text-cream transition group-hover:text-bourbon">
                  {article.title}
                </h4>
              </Link>
            ))}
          </div>

          <div className="border border-cream/15 p-5">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-racing-red">
              Cultural Calendar
            </p>
            <ul className="mt-4 divide-y divide-cream/10">
              {CULTURAL_CALENDAR.map((item) => (
                <li key={item.event} className="py-3">
                  <p className="font-sans text-xs uppercase tracking-[0.08em] text-cream/50">
                    {item.date} &middot; {item.location}
                  </p>
                  <p className="mt-1 font-serif text-base text-cream">{item.event}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
