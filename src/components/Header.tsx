"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getPrimaryNavItems } from "@/lib/categories";
import RegionsDropdown from "@/components/RegionsDropdown";
import MobileMenu from "@/components/MobileMenu";
import SearchModal from "@/components/SearchModal";

export default function Header() {
  const navItems = getPrimaryNavItems();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-fence bg-paper/95 backdrop-blur">
      <div
        className={`mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 transition-[padding] duration-200 sm:px-6 lg:px-8 ${
          scrolled ? "py-2.5" : "py-4"
        }`}
      >
        <div className="flex items-center gap-3">
          <MobileMenu />
          <Link href="/" aria-label="Kentucky Standard home" className="block leading-none">
            <span className="block font-serif text-xl font-medium tracking-tight text-ink sm:text-2xl">
              Kentucky
            </span>
            <span className="block font-serif text-xl font-medium tracking-tight text-ink sm:text-2xl">
              Standard
            </span>
            {!scrolled ? (
              <span className="mt-1.5 block font-sans text-[11px] uppercase tracking-[0.18em] text-muted">
                Tradition in Motion.
              </span>
            ) : null}
          </Link>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap border-b-2 border-transparent py-1 font-sans text-[13px] text-ink/85 transition hover:border-racing-red hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
          <RegionsDropdown />
        </nav>

        <div className="flex items-center gap-1">
          <SearchModal />
        </div>
      </div>
    </header>
  );
}
