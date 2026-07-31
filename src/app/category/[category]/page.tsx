import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllCategories, getCategoryMeta } from "@/lib/categories";
import { getArticlesByCategory } from "@/lib/articles";
import { paginate, DEFAULT_PAGE_SIZE } from "@/lib/pagination";
import { buildMetadata } from "@/lib/metadata";
import { formatDateShort } from "@/lib/dates";
import SafeImage from "@/components/SafeImage";
import ArchiveList from "@/components/ArchiveList";
import Pagination from "@/components/Pagination";
import type { Article, Category } from "@/types/article";

export function generateStaticParams() {
  return getAllCategories().map((category) => ({ category: category.slug }));
}

interface PageProps {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const meta = getCategoryMeta(category);
  if (!meta) {
    return buildMetadata({
      title: "Category Not Found",
      description: "This category could not be found.",
      path: `/category/${category}`,
    });
  }
  return buildMetadata({ title: meta.editorialLabel, description: meta.description, path: `/category/${meta.slug}` });
}

function CategoryHero({ category, featured }: { category: Category; featured: Article }) {
  if (category === "kentucky") {
    return (
      <div className="bg-cream py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Link href={`/article/${featured.slug}`} className="group grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <SafeImage src={featured.image} alt={featured.title} fill sizes="50vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bluegrass">{featured.location ?? "Statewide"}</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">{featured.title}</h2>
              <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-ink/75">{featured.excerpt}</p>
            </div>
          </Link>
        </div>
      </div>
    );
  }

  if (category === "politics" || category === "opinion") {
    return (
      <div className="bg-paper py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-racing-red">Featured</p>
          <h2 className="mt-4">
            <Link href={`/article/${featured.slug}`} className="font-serif text-3xl italic leading-tight text-ink transition hover:text-bluegrass sm:text-5xl">
              {featured.title}
            </Link>
          </h2>
          <p className="mt-5 font-sans text-base leading-relaxed text-ink/70">{featured.excerpt}</p>
          <p className="mt-4 font-sans text-xs text-ink/50">
            By {featured.author} &middot; {formatDateShort(featured.date)}
          </p>
        </div>
      </div>
    );
  }

  if (category === "business") {
    return (
      <div className="border-y border-ink bg-cream py-10 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Link href={`/article/${featured.slug}`} className="group grid grid-cols-1 gap-6 sm:grid-cols-[220px_1fr]">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <SafeImage src={featured.image} alt={featured.title} fill sizes="220px" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center border-l-0 sm:border-l sm:border-fence sm:pl-6">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bluegrass">{featured.location ?? "Statewide"}</p>
              <h2 className="mt-2 font-serif text-2xl leading-tight text-ink sm:text-3xl">{featured.title}</h2>
              <p className="mt-3 max-w-lg font-sans text-sm leading-relaxed text-ink/75">{featured.excerpt}</p>
            </div>
          </Link>
        </div>
      </div>
    );
  }

  if (category === "technology") {
    return (
      <div className="bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-0.5 bg-fence px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          <Link href={`/article/${featured.slug}`} className="group col-span-1 block bg-white p-6 sm:col-span-2">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <SafeImage src={featured.image} alt={featured.title} fill sizes="60vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <h2 className="mt-4 font-serif text-2xl leading-tight text-ink sm:text-3xl">{featured.title}</h2>
            <p className="mt-2 font-sans text-sm leading-relaxed text-ink/75">{featured.excerpt}</p>
          </Link>
          <div className="flex flex-col justify-center gap-3 bg-white p-6">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bluegrass">
              {featured.location ?? "Kentucky"}
            </p>
            <p className="font-sans text-sm text-muted">
              {featured.author} &middot; {formatDateShort(featured.date)}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (category === "travel" || category === "food-culture") {
    return (
      <Link href={`/article/${featured.slug}`} className="group relative block aspect-[21/9] w-full overflow-hidden bg-ink">
        <SafeImage src={featured.image} alt={featured.title} fill sizes="100vw" className="object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-bourbon">
            {category === "travel" ? "Travel Journal" : "Bourbon & Table"}
          </p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl italic leading-tight text-cream sm:text-5xl">{featured.title}</h2>
        </div>
      </Link>
    );
  }

  if (category === "beauty-wellness") {
    return (
      <div className="bg-cream py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Link href={`/article/${featured.slug}`} className="group grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.55fr)_1fr]">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <SafeImage src={featured.image} alt={featured.title} fill sizes="40vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bluegrass">{featured.location ?? "Kentucky"}</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">{featured.title}</h2>
              <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-ink/75">{featured.excerpt}</p>
            </div>
          </Link>
        </div>
      </div>
    );
  }

  if (category === "sports") {
    return (
      <Link href={`/article/${featured.slug}`} className="group relative block aspect-[3/2] w-full overflow-hidden bg-ink sm:aspect-[21/9]">
        <SafeImage src={featured.image} alt={featured.title} fill sizes="100vw" className="object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-racing-red">Run of State</p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl leading-tight text-cream sm:text-5xl">{featured.title}</h2>
        </div>
      </Link>
    );
  }

  return (
    <div className="bg-bluegrass-dark py-12 lg:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Link href={`/article/${featured.slug}`} className="group grid grid-cols-1 gap-6 sm:grid-cols-[280px_1fr]">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <SafeImage src={featured.image} alt={featured.title} fill sizes="280px" className="object-cover transition duration-700 group-hover:scale-105" />
          </div>
          <div className="flex flex-col justify-center">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-bourbon">{featured.location ?? "Kentucky"}</p>
            <h2 className="mt-2 font-serif text-2xl leading-tight text-cream sm:text-3xl">{featured.title}</h2>
            <p className="mt-3 max-w-lg font-sans text-sm leading-relaxed text-cream/70">{featured.excerpt}</p>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default async function CategoryPage({ params, searchParams }: PageProps) {
  const { category: categorySlug } = await params;
  const { page } = await searchParams;
  const meta = getCategoryMeta(categorySlug);
  if (!meta) notFound();

  const articles = getArticlesByCategory(meta.slug);
  const [featured, ...rest] = articles;
  const result = paginate(rest, page, DEFAULT_PAGE_SIZE);
  const isDark = meta.slug === "culture";

  return (
    <div>
      <div className={`border-b border-fence px-0 ${isDark ? "bg-bluegrass-dark" : "bg-white"}`}>
        <div className="mx-auto max-w-[1440px] px-4 pt-8 sm:px-6 lg:px-8">
          <p className={`font-sans text-xs font-semibold uppercase tracking-[0.16em] ${isDark ? "text-bourbon" : "text-racing-red"}`}>
            Section
          </p>
          <h1 className={`mt-2 font-serif text-4xl sm:text-5xl ${isDark ? "text-cream" : "text-ink"}`}>{meta.editorialLabel}</h1>
          <p className={`mt-3 max-w-2xl pb-8 font-sans text-sm leading-relaxed ${isDark ? "text-cream/70" : "text-ink-soft"}`}>
            {meta.description}
          </p>
        </div>
      </div>

      {featured ? <CategoryHero category={meta.slug} featured={featured} /> : null}

      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        <ArchiveList articles={result.items} emptyMessage="More stories from this section are on the way." />
        <Pagination result={result} basePath={`/category/${meta.slug}`} />
      </div>
    </div>
  );
}
