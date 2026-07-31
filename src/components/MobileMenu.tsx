"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { getPrimaryNavItems } from "@/lib/categories";
import { getAllLocations } from "@/lib/locations";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const navItems = getPrimaryNavItems();
  const locations = getAllLocations();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="flex h-9 w-9 items-center justify-center text-ink"
      >
        <Menu size={22} aria-hidden="true" />
      </button>

      {open ? (
        <div className="fixed inset-0 z-[100] bg-paper" role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="flex items-center justify-between border-b border-fence px-5 py-4">
            <span className="font-serif text-xl leading-none tracking-tight text-ink">
              Kentucky Standard
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-9 w-9 items-center justify-center text-ink"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <nav className="max-h-[calc(100vh-73px)] overflow-y-auto px-5 py-6">
            <ul className="flex flex-col gap-1">
              <li>
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="block py-2.5 font-serif text-2xl text-ink"
                >
                  Home
                </Link>
              </li>
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-2.5 font-serif text-2xl text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 mb-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-racing-red">
              Regions
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {locations.map((location) => (
                <li key={location.slug}>
                  <Link
                    href={`/local/${location.slug}`}
                    onClick={() => setOpen(false)}
                    className="block py-1.5 font-sans text-sm text-ink/80"
                  >
                    {location.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
