import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: "Contact the Kentucky Standard newsroom with tips, corrections, and inquiries.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-racing-red">Contact</p>
        <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Get in Touch</h1>

        <div className="prose-article mt-8">
          <p>
            We welcome story tips, corrections, and feedback from readers across the Commonwealth. Reach the
            Kentucky Standard newsroom using the contacts below.
          </p>
          <h2>Newsroom</h2>
          <p>
            General inquiries and story tips: <a href="mailto:newsroom@kentuckystandard.example">newsroom@kentuckystandard.example</a>
          </p>
          <h2>Corrections</h2>
          <p>
            To report an error, email <a href="mailto:corrections@kentuckystandard.example">corrections@kentuckystandard.example</a>{" "}
            or see our <a href="/corrections">Corrections</a> page.
          </p>
          <h2>Advertising &amp; Partnerships</h2>
          <p>
            For advertising and partnership inquiries, contact{" "}
            <a href="mailto:partnerships@kentuckystandard.example">partnerships@kentuckystandard.example</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
