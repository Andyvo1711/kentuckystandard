import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-white px-4">
      <div className="max-w-md text-center">
        <p className="font-serif text-8xl text-bluegrass">404</p>
        <h1 className="mt-4 font-serif text-3xl text-ink">Off the Front Stretch</h1>
        <p className="mt-3 font-sans text-sm leading-relaxed text-ink-soft">
          The page you&rsquo;re looking for doesn&rsquo;t exist, or the story may have moved.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block border border-bluegrass px-6 py-3 font-sans text-sm font-semibold text-bluegrass transition hover:bg-bluegrass hover:text-white"
        >
          Back to Kentucky Standard
        </Link>
      </div>
    </div>
  );
}
