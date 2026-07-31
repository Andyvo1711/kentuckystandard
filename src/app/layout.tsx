import type { Metadata } from "next";
import { Newsreader, Archivo } from "next/font/google";
import Header from "@/components/Header";
import EditionStrip from "@/components/EditionStrip";
import Footer from "@/components/Footer";
import { buildMetadata, buildOrganizationJsonLd, buildWebsiteJsonLd } from "@/lib/metadata";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = buildMetadata({
  title: "Kentucky Standard",
  description:
    "Kentucky Standard is a statewide digital news publication covering politics, business, technology, travel, food & culture, beauty & wellness, sports, culture, and opinion across the Commonwealth of Kentucky.",
  path: "/",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = buildOrganizationJsonLd();
  const websiteJsonLd = buildWebsiteJsonLd();

  return (
    <html lang="en">
      <body className={`${newsreader.variable} ${archivo.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-racing-red focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <EditionStrip />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
