# Kentucky Standard

**Tradition in Motion.**
*A Journal of the Commonwealth*

Kentucky Standard is a statewide digital news publication built with Next.js (App Router), TypeScript, and Tailwind CSS. It covers Kentucky, politics, business, technology, travel, food & culture, beauty & wellness, sports, culture, and opinion across the entire Commonwealth — Louisville, Lexington, Frankfort, Bowling Green, Owensboro, Covington, Northern Kentucky, Central Kentucky, Western Kentucky, Eastern Kentucky, Appalachian Kentucky, the Bluegrass Region, and Rural Kentucky. Content lives entirely in Markdown files; there is no database, CMS, or authentication.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Build for production:

```bash
npm run build
npm run start
```

## Environment Variables

Copy `.env.example` to `.env.local` and set your site's public URL (used for canonical links, Open Graph tags, and the sitemap):

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

If unset, the site falls back to `http://localhost:3000` automatically, so the project runs without any configuration.

## Editorial Naming System

Kentucky Standard uses standard technical slugs for routes and Markdown categories, but displays several sections under distinct editorial names in navigation and headings. The route always stays the SEO-stable slug; only the on-page label changes.

| Technical category slug | Route | Editorial display name |
| --- | --- | --- |
| `kentucky` | `/category/kentucky` | Kentucky (statewide desk) |
| `politics` | `/category/politics` | Politics |
| `business` | `/category/business` | Main Street |
| `technology` | `/category/technology` | Technology |
| `travel` | `/category/travel` | Travel |
| `food-culture` | `/category/food-culture` | Bourbon & Table |
| `beauty-wellness` | `/category/beauty-wellness` | Well Kept |
| `sports` | `/category/sports` | Run of State |
| `culture` | `/category/culture` | Kentucky After Hours |
| `opinion` | `/category/opinion` | The Long Read |

The homepage additionally features "The Front Stretch" (top stories), "Across the Commonwealth" (statewide regional index), "Bluegrass" (a signature visual chapter drawn from Bluegrass Region content), and "The Standard Archive" (links into the full, unlimited article library).

## Publishing a New Article

**No source code changes are required to publish a standard article.**

1. Create a new `.md` file inside `content/articles/` (the filename becomes the fallback slug).
2. Add valid YAML frontmatter:

   ```yaml
   ---
   title: "Your Headline Here"
   slug: "your-headline-here"
   excerpt: "A one or two sentence summary of the story."
   date: "2026-08-01"
   author: "Kentucky Standard Staff"
   authorRole: "Contributing Editor" # optional
   category: "kentucky" # kentucky | politics | business | technology | travel | food-culture | beauty-wellness | sports | culture | opinion
   location: "Louisville" # optional — matches a regional page when it corresponds to Louisville, Lexington, Frankfort, Bowling Green, Owensboro, Covington, Northern Kentucky, Central Kentucky, Western Kentucky, Eastern Kentucky, Appalachian Kentucky, Bluegrass Region, or Rural Kentucky
   image: "https://images.unsplash.com/photo-example"
   featured: false
   breaking: false
   tags:
     - Example Tag
   ---
   ```

3. Write the article body in Markdown below the frontmatter (paragraphs, `##`/`###` headings, ordered and unordered lists, blockquotes, links, bold/italic, and images are all supported).
4. Commit and push the file.
5. Redeploy (Vercel redeploys automatically on push if connected to your Git repository).

### What "Unlimited Articles" Means Here

- The site reads every `.md` file in `content/articles/` dynamically at build/request time — nothing is hardcoded or manually imported.
- Category, regional (`/local/[location]`), and tag (`/tag/[tag]`) archives automatically include every matching article and paginate at 12 per page (configurable via `DEFAULT_PAGE_SIZE` in `src/lib/pagination.ts`).
- Search (`/search` and `/api/search`) scans every article's title, excerpt, category, location, tags, and full body — not just featured or homepage content.
- The sitemap (`/sitemap.xml`) is generated dynamically and includes every valid article, category, region, and tag automatically.
- The homepage only ever displays a curated, limited selection of recent/featured stories per section. That display limit is a homepage design choice, not a publishing ceiling — the 55 sample articles included are a starting point, not a maximum.

## Project Structure

```text
src/
  app/                  Routes (App Router)
  components/           Header, homepage sections, article UI, shared UI
  lib/                  Markdown parsing, categories, locations, tags,
                         dates, pagination, search, metadata utilities
  types/article.ts      Category/Location enums and Article types
content/articles/       All Markdown articles (55 included to start)
public/                 Placeholder images and static assets
```

## Design System

- **Palette:** cream/paper backgrounds, bluegrass green as the primary brand color, bluegrass-dark for immersive sections (Kentucky After Hours, footer), bourbon brown reserved for small editorial accents, racing red used sparingly for breaking labels, section numbers, and live markers.
- **Typography:** Newsreader (serif) for headlines, logo, and pull quotes; Archivo (sans) for body copy, navigation, and interface elements.
- **Layout:** Every homepage section (Front Stretch, Across the Commonwealth, Bluegrass, Politics, Main Street, Bourbon & Table, Well Kept, Run of State, Kentucky After Hours, The Long Read, The Standard Archive) uses a distinct editorial layout rather than a repeated card grid.

## Build Safety

The site is defensively coded against incomplete or malformed content:

- Invalid or missing dates never throw — they render as `Date unavailable` and sort to the end of any date-ordered list.
- Missing or malformed images fall back to a local placeholder SVG (`SafeImage` component), both server-side and on client-side load errors.
- Unknown categories, locations, tags, and slugs resolve to a safe `notFound()` response rather than crashing.
- Pagination clamps invalid, negative, or out-of-range page numbers to a safe page rather than erroring.
- Empty categories, empty regions, and empty search results render clear empty states instead of blank pages.

## Deploying to Vercel

1. Push this repository to GitHub (see below).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Set the `NEXT_PUBLIC_SITE_URL` environment variable in the Vercel project settings to your production domain (e.g. `https://kentuckystandard.example.com`).
4. Deploy. No additional configuration, database, or API keys are required.

## Git Instructions

```bash
git init
git add .
git commit -m "Initial Kentucky Standard website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## License

All article content is original demonstration content created for this project.
