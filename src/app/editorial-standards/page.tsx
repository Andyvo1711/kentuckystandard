import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Editorial Standards",
  description: "The editorial standards guiding Kentucky Standard's reporting across the Commonwealth.",
  path: "/editorial-standards",
});

export default function EditorialStandardsPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-racing-red">Standards</p>
        <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Editorial Standards</h1>

        <div className="prose-article mt-8">
          <p>
            Kentucky Standard is committed to accurate, fair, and independent journalism covering every region of
            the Commonwealth. These standards guide how we report, write, and correct our work.
          </p>
          <h2>Accuracy</h2>
          <p>
            We verify facts before publication and attribute claims to named sources whenever possible. When we
            cannot independently confirm a claim, we say so.
          </p>
          <h2>Independence</h2>
          <p>
            Our news reporting is editorially independent from advertisers, sponsors, and outside interests. Opinion
            and analysis pieces are clearly labeled and separated from news coverage.
          </p>
          <h2>Fairness</h2>
          <p>
            We seek comment from people and institutions covered in our reporting and give subjects a fair
            opportunity to respond before publication.
          </p>
          <h2>Corrections</h2>
          <p>
            When we get something wrong, we correct it publicly and promptly. See our{" "}
            <a href="/corrections">Corrections</a> page for our process.
          </p>
        </div>
      </div>
    </div>
  );
}
