import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticles } from "@/lib/articles";
import { getAllCategories } from "@/lib/categories";
import { getAllLocations } from "@/lib/locations";
import { paginate, DEFAULT_PAGE_SIZE } from "@/lib/pagination";
import { buildMetadata } from "@/lib/metadata";
import ArchiveList from "@/components/ArchiveList";
import Pagination from "@/components/Pagination";

export const metadata: Metadata = buildMetadata({
  title: "The Standard Archive",
  description: "The complete Kentucky Standard archive — every story published across the Commonwealth.",
  path: "/archive",
});

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function ArchivePage({ searchParams }: PageProps) {
  const { page } = await searchParams;
  const articles = getAllArticles();
  const result = paginate(articles, page, DEFAULT_PAGE_SIZE);
  const categories = getAllCategories();
  const locations = getAllLocations();

  return (
    <div className="bg-paper">
      <div className="border-b border-fence bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-racing-red">Complete Archive</p>
          <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">The Standard Archive</h1>
          <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-ink-soft">
            More stories from across the Commonwealth. Every article Kentucky Standard has published, in one place.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-bluegrass">Sections</p>
              <ul className="mt-3 flex flex-col gap-2">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link href={`/category/${category.slug}`} className="font-sans text-sm text-ink/80 transition hover:text-bluegrass">
                      {category.editorialLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-bluegrass">Regions</p>
              <ul className="mt-3 flex flex-col gap-2">
                {locations.map((location) => (
                  <li key={location.slug}>
                    <Link href={`/local/${location.slug}`} className="font-sans text-sm text-ink/80 transition hover:text-bluegrass">
                      {location.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <p className="mb-4 font-sans text-sm text-ink/60">
              {result.totalItems} {result.totalItems === 1 ? "story" : "stories"} published
            </p>
            <ArchiveList articles={result.items} emptyMessage="No stories published yet." />
            <Pagination result={result} basePath="/archive" />
          </div>
        </div>
      </div>
    </div>
  );
}
