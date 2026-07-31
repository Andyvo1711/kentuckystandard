import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Corrections",
  description: "How Kentucky Standard handles corrections to published reporting.",
  path: "/corrections",
});

export default function CorrectionsPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-racing-red">Corrections</p>
        <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Corrections Policy</h1>

        <div className="prose-article mt-8">
          <p>
            Kentucky Standard corrects errors of fact promptly and transparently. If you believe a story contains an
            error, please contact us with the article headline, URL, and a description of the issue.
          </p>
          <h2>How to Report an Error</h2>
          <p>
            Email <a href="mailto:corrections@kentuckystandard.example">corrections@kentuckystandard.example</a> with
            details. Our editors review every report and respond as quickly as possible.
          </p>
          <h2>How We Correct</h2>
          <p>
            Factual errors are corrected in the original article, with a note describing the change when the error
            is substantive. We do not silently alter published reporting.
          </p>
          <p>There are no outstanding corrections at this time.</p>
        </div>
      </div>
    </div>
  );
}
