import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "The Kentucky Standard privacy policy.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-racing-red">Legal</p>
        <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Privacy Policy</h1>

        <div className="prose-article mt-8">
          <p>
            This privacy policy describes how Kentucky Standard handles information collected through this website.
          </p>
          <h2>Information We Collect</h2>
          <p>
            The newsletter signup form on this site collects only the email address you choose to provide. This
            demonstration site does not connect to an external email platform, and submitted addresses are not
            stored or transmitted.
          </p>
          <h2>Cookies</h2>
          <p>Kentucky Standard does not use tracking cookies or third-party advertising trackers.</p>
          <h2>Contact</h2>
          <p>
            Questions about this policy can be sent to{" "}
            <a href="mailto:privacy@kentuckystandard.example">privacy@kentuckystandard.example</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
