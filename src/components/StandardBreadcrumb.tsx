import Link from "next/link";

interface StandardBreadcrumbProps {
  section: string;
  sectionHref?: string;
}

export default function StandardBreadcrumb({ section, sectionHref }: StandardBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted">
      <Link href="/" className="transition hover:text-ink">
        Standard
      </Link>
      <span className="mx-2 text-fence" aria-hidden="true">
        &bull;
      </span>
      <Link href="/category/kentucky" className="transition hover:text-ink">
        Kentucky
      </Link>
      <span className="mx-2 text-fence" aria-hidden="true">
        &bull;
      </span>
      {sectionHref ? (
        <Link href={sectionHref} className="transition hover:text-ink">
          {section}
        </Link>
      ) : (
        <span>{section}</span>
      )}
    </nav>
  );
}
