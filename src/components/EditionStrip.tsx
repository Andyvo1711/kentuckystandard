import { formatDateEdition } from "@/lib/dates";

export default function EditionStrip() {
  const today = new Date().toISOString().slice(0, 10);
  const label = formatDateEdition(today);

  return (
    <div className="border-b border-fence bg-cream">
      <div className="mx-auto flex h-9 max-w-[1440px] items-center overflow-x-auto px-4 no-scrollbar sm:px-6 lg:px-8">
        <p className="whitespace-nowrap font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
          The Commonwealth Edition
          <span className="mx-2 text-racing-red" aria-hidden="true">
            &bull;
          </span>
          {label}
          <span className="mx-2 text-racing-red" aria-hidden="true">
            &bull;
          </span>
          Vol. 01
        </p>
      </div>
    </div>
  );
}
