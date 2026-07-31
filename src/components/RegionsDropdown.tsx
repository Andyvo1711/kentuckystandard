import Link from "next/link";
import { getAllLocations } from "@/lib/locations";

export default function RegionsDropdown() {
  const locations = getAllLocations();

  return (
    <details className="group relative">
      <summary className="flex cursor-pointer list-none items-center gap-1 font-sans text-[13px] text-ink/85 transition hover:text-ink [&::-webkit-details-marker]:hidden">
        Regions
        <span aria-hidden="true" className="text-[10px] transition group-open:rotate-180">
          &#9662;
        </span>
      </summary>
      <div className="absolute right-0 top-full z-50 mt-3 w-60 border border-fence bg-paper py-2 shadow-[0_8px_24px_rgba(30,33,31,0.08)]">
        {locations.map((location) => (
          <Link
            key={location.slug}
            href={`/local/${location.slug}`}
            className="block px-4 py-2 font-sans text-sm text-ink/80 transition hover:bg-cream hover:text-bluegrass"
          >
            {location.label}
          </Link>
        ))}
      </div>
    </details>
  );
}
