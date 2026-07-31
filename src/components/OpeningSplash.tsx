import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import SafeImage from "@/components/SafeImage";
import type { Article } from "@/types/article";

interface OpeningSplashProps {
  topStory?: Article;
}

export default function OpeningSplash({ topStory }: OpeningSplashProps) {
  return (
    <section className="relative flex min-h-[78vh] w-full items-end overflow-hidden bg-ink sm:min-h-[85vh]" aria-label="Featured">
      <div className="absolute inset-0">
        <SafeImage
          src={topStory?.image}
          alt={topStory?.title ?? "Kentucky landscape"}
          fill
          priority
          sizes="100vw"
          className="splash-image object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/10" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-14 pt-32 sm:px-6 sm:pb-20 lg:px-8">
        <div className="splash-fade max-w-3xl">
          <p className="font-serif text-4xl leading-[0.95] tracking-tight text-cream sm:text-6xl lg:text-7xl">
            Kentucky
            <br />
            Standard
          </p>
          <p className="mt-5 font-serif text-xl italic text-cream/85 sm:text-2xl">Tradition in Motion.</p>
          <Link
            href={topStory ? `/article/${topStory.slug}` : "/category/kentucky"}
            className="mt-8 inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.12em] text-cream transition hover:text-racing-red"
          >
            Today across the Commonwealth
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center" aria-hidden="true">
        <ChevronDown className="animate-bounce text-cream/70" size={22} />
      </div>
    </section>
  );
}
