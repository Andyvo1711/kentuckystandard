import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { getPrimaryNavItems } from "@/lib/categories";

const FOOTER_REGIONS = [
  { slug: "louisville", label: "Louisville" },
  { slug: "lexington", label: "Lexington" },
  { slug: "frankfort", label: "Frankfort" },
  { slug: "bowling-green", label: "Bowling Green" },
  { slug: "owensboro", label: "Owensboro" },
  { slug: "northern-kentucky", label: "Northern Kentucky" },
  { slug: "western-kentucky", label: "Western Kentucky" },
  { slug: "eastern-kentucky", label: "Eastern Kentucky" },
  { slug: "appalachian-kentucky", label: "Appalachian Kentucky" },
  { slug: "bluegrass-region", label: "Bluegrass Region" },
];

export default function Footer() {
  const navItems = getPrimaryNavItems();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-bluegrass-dark bg-bluegrass-dark text-cream">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="block leading-none">
              <span className="block font-serif text-xl text-cream">Kentucky</span>
              <span className="block font-serif text-xl text-cream">Standard</span>
            </Link>
            <p className="mt-3 max-w-xs font-sans text-sm text-cream/60">Tradition in Motion.</p>
            <div className="mt-6 flex items-center gap-4">
              <a href="#" aria-label="Kentucky Standard on Twitter" className="text-cream/60 transition hover:text-cream">
                <Twitter size={18} aria-hidden="true" />
              </a>
              <a href="#" aria-label="Kentucky Standard on Instagram" className="text-cream/60 transition hover:text-cream">
                <Instagram size={18} aria-hidden="true" />
              </a>
              <a href="#" aria-label="Kentucky Standard on Facebook" className="text-cream/60 transition hover:text-cream">
                <Facebook size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-cream/50">
              Sections
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              <li>
                <Link href="/category/kentucky" className="font-sans text-sm text-cream/70 transition hover:text-cream">
                  Kentucky
                </Link>
              </li>
              {navItems
                .filter((item) => item.href !== "/category/kentucky")
                .map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="font-sans text-sm text-cream/70 transition hover:text-cream">
                      {item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-cream/50">
              Regions
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              {FOOTER_REGIONS.map((region) => (
                <li key={region.slug}>
                  <Link href={`/local/${region.slug}`} className="font-sans text-sm text-cream/70 transition hover:text-cream">
                    {region.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-cream/50">
              About
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              <li>
                <Link href="/about" className="font-sans text-sm text-cream/70 transition hover:text-cream">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="font-sans text-sm text-cream/70 transition hover:text-cream">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/editorial-standards" className="font-sans text-sm text-cream/70 transition hover:text-cream">
                  Editorial Standards
                </Link>
              </li>
              <li>
                <Link href="/corrections" className="font-sans text-sm text-cream/70 transition hover:text-cream">
                  Corrections
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="font-sans text-sm text-cream/70 transition hover:text-cream">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="font-sans text-sm text-cream/70 transition hover:text-cream">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="font-sans text-sm text-cream/70 transition hover:text-cream">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-cream/15 pt-6 font-sans text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Kentucky Standard. All rights reserved.</p>
          <p>A Journal of the Commonwealth. Published across Kentucky.</p>
        </div>
      </div>
    </footer>
  );
}
