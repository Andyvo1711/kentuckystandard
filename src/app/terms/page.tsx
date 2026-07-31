import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description: "The Kentucky Standard terms of use.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-racing-red">Legal</p>
        <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Terms of Use</h1>

        <div className="prose-article mt-8">
          <p>
            By accessing Kentucky Standard, you agree to use this site for lawful, personal, non-commercial
            purposes.
          </p>
          <h2>Content</h2>
          <p>
            All articles, headlines, and images published on Kentucky Standard are the property of Kentucky
            Standard unless otherwise noted, and may not be reproduced without permission.
          </p>
          <h2>No Warranty</h2>
          <p>
            Content is provided for informational purposes. Kentucky Standard makes reasonable efforts toward
            accuracy but does not warrant that all information is complete or error-free.
          </p>
          <h2>Changes</h2>
          <p>These terms may be updated from time to time. Continued use of the site constitutes acceptance of any changes.</p>
        </div>
      </div>
    </div>
  );
}
