import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description: "Learn about Kentucky Standard, a statewide digital news publication covering the entire Commonwealth of Kentucky.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-racing-red">About Us</p>
        <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Kentucky Standard</h1>
        <p className="mt-2 font-serif text-xl italic text-ink/70">Tradition in Motion.</p>

        <div className="prose-article mt-8">
          <p>
            Kentucky Standard is a statewide digital news publication covering the people, places, and decisions
            shaping the Commonwealth, from the neighborhoods of Louisville and the horse farms outside Lexington to
            the coalfields of Appalachian Kentucky and the smallest rural county seat.
          </p>
          <p>
            We built Kentucky Standard around a simple idea: Kentucky is bigger than any single region or
            industry. Our newsroom covers politics, business, technology, travel, food and culture, beauty and
            wellness, sports, and opinion with the same editorial standard, whether the story comes from Frankfort,
            Owensboro, or a town most of the state has never heard of.
          </p>
          <h2>Our Coverage Area</h2>
          <p>
            Kentucky Standard reports across Louisville, Lexington, Frankfort, Bowling Green, Owensboro, Covington,
            Northern Kentucky, Central Kentucky, Western Kentucky, Eastern Kentucky, Appalachian Kentucky, the
            Bluegrass Region, and Rural Kentucky. We believe statewide journalism means treating every region as
            newsworthy, not just the largest metro areas.
          </p>
          <h2>Editorial Independence</h2>
          <p>
            Kentucky Standard is editorially independent. Our reporting and opinion sections are clearly separated,
            and our journalists are expected to disclose conflicts of interest and correct errors transparently.
            Read our full <a href="/editorial-standards">Editorial Standards</a> for more detail.
          </p>
        </div>
      </div>
    </div>
  );
}
