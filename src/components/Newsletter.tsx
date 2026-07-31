"use client";

import { useState } from "react";

export default function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="bg-bluegrass-dark" aria-labelledby="newsletter-heading">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-cream/70">
            Newsletter
          </p>
          <h2 id="newsletter-heading" className="mt-3 font-serif text-3xl text-cream sm:text-4xl">
            The Morning Standard
          </h2>
          <p className="mt-4 font-sans text-sm leading-relaxed text-cream/60">
            A concise Kentucky briefing covering statewide news, local communities, business, culture, sports, and
            daily life.
          </p>

          {submitted ? (
            <p className="mt-8 font-sans text-sm text-cream" role="status">
              You&rsquo;re on the list. Look for The Morning Standard in your inbox soon.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full border border-cream/25 bg-transparent px-4 py-3 font-sans text-sm text-cream placeholder:text-cream/40 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 border border-racing-red bg-racing-red px-6 py-3 font-sans text-sm font-semibold text-white transition hover:bg-racing-red/85"
              >
                Subscribe
              </button>
            </form>
          )}
          <p className="mt-4 font-sans text-xs text-cream/50">
            No spam. Unsubscribe anytime. Read our{" "}
            <a href="/privacy" className="underline hover:text-cream">
              privacy policy
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
