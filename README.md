# SortieManga — Romance Anime Blog

The content and SEO engine for [Shortcat](https://apps.apple.com/fr/app/shortcat-stream-short-anime/id6756181744). Built with Next.js 16, Tailwind CSS 4, and Sanity CMS.

## Quick Start (Local)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No configuration needed — the blog runs with built-in seed data when Sanity credentials are absent.

## Production Build (Local)

```bash
npm run build
npm start
```

## Environment Variables

Copy `.env.example` to `.env` to customize:

| Variable | Required | Default | Description |
|---|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | No | `placeholder` | Sanity project ID. Leave unset or `placeholder` to use seed data. |
| `NEXT_PUBLIC_SANITY_DATASET` | No | `production` | Sanity dataset name. |
| `NEXT_PUBLIC_POSTHOG_KEY` | No | — | PostHog project API key for analytics. |
| `NEXT_PUBLIC_GA_ID` | No | — | Google Analytics 4 measurement ID. |
| `REVALIDATE_SECRET` | No | — | Secret for the `/api/revalidate` ISR endpoint. |

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Homepage
│   ├── layout.tsx          # Root layout (header, footer, analytics)
│   ├── sitemap.ts          # Auto-generated XML sitemap
│   ├── robots.ts           # robots.txt
│   ├── api/revalidate/     # ISR cache revalidation endpoint
│   └── {anime,review,guide,news}/
│       ├── page.tsx         # Category listing
│       ├── [slug]/page.tsx  # Article detail
│       └── page/[page]/     # Paginated category pages
├── components/             # React components
│   ├── cta/                # Shortcat CTA components (deep links, banners)
│   └── ...                 # Layout, article display, analytics
└── lib/                    # Utilities
    ├── queries.ts          # Sanity queries with seed data fallback
    ├── seed-data.ts        # 9 sample articles for local dev
    ├── seo.ts              # JSON-LD structured data builders
    ├── analytics.ts        # PostHog event tracking
    └── shortcat-links.ts   # App deep link + UTM URL builders
```

## Content Categories

- `/anime` — Anime lists, rankings, recommendations
- `/review` — Anime and manga reviews
- `/guide` — Rewatch guides, beginner guides
- `/news` — Industry news, release announcements

## CMS Integration

Connect to Sanity by setting `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` in `.env`. The blog automatically switches from seed data to live CMS content. Use the `/api/revalidate` endpoint with webhooks for ISR cache invalidation.
