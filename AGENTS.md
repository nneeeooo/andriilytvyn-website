# nneeeooo-website

Personal site: blog, portfolio and 9:16 videos. SSR, SEO-first.

## Layout

Bun workspace monorepo. Bun uses the isolated linker: each package's deps live in its own `node_modules`.

| Folder    | Package            | What                                                                     |
| --------- | ------------------ | ------------------------------------------------------------------------ |
| `next/`   | `@nneeeooo/web`    | Next.js site. Read `next/AGENTS.md` before writing Next code             |
| `sanity/` | `@nneeeooo/studio` | Sanity Studio. Project `5zmqw6cj`, dataset `production`, host `nneeeooo` |

Lint and format config (`.oxlintrc.json`, `.oxfmtrc.json`) live at the root and cover both packages.
Add a dependency to one package: `bun add <pkg> --cwd next` (or `--cwd sanity`).

## Stack

Installed now:

| Layer                     | Choice                                                                                                                                                                                                                                                                                                                                |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Runtime / package manager | Bun (`bun add`, `bun run`; never npm/yarn/pnpm for installs)                                                                                                                                                                                                                                                                          |
| Framework                 | Next.js 16 App Router, React 19 (Server Components by default)                                                                                                                                                                                                                                                                        |
| Language                  | TypeScript, strict                                                                                                                                                                                                                                                                                                                    |
| Styling                   | Tailwind CSS v4                                                                                                                                                                                                                                                                                                                       |
| Lint                      | oxlint (`.oxlintrc.json`: typescript, unicorn, oxc, react, jsx-a11y, nextjs, import)                                                                                                                                                                                                                                                  |
| Format                    | oxfmt (`.oxfmtrc.json`, defaults)                                                                                                                                                                                                                                                                                                     |
| CMS                       | Sanity Studio v6 (`sanity/`): schemas `profile` (singleton), `creo`, `post`, `project`, `tool`                                                                                                                                                                                                                                        |
| CMS in web                | `next-sanity` client + GROQ in `next/sanity/queries.ts`, typed by Sanity TypeGen (`next/sanity/types.ts`)                                                                                                                                                                                                                             |
| i18n                      | `next-intl`: `en` at `/`, `uk` at `/uk` (`next/i18n/`, `next/proxy.ts`). UI text in `next/messages/*.json`, overridable in Studio (`uiStrings` doc). Content: `*_uk` fields in Sanity, `$locale` in GROQ                                                                                                                              |
| Images                    | Sanity CDN via global `next/image` loader `next/sanity/image-loader.ts`; icons/logos `unoptimized`                                                                                                                                                                                                                                    |
| Analytics                 | GA4 via `@next/third-parties/google` in `next/components/analytics.tsx`: Consent Mode v2 basic (gtag.js loads only after Allow), banner + footer "Cookie settings". Off unless `NEXT_PUBLIC_GA_ID` is set. Custom events: `track()` or a `data-event` / `data-event-source` attribute on links; new params need a GA custom dimension |

SEO: `pageMetadata()` in `next/i18n/seo.ts` (title, canonical, hreflang, Open Graph). Structured data: `JsonLd` +
builders in `next/components/json-ld.tsx`; every node links to one Person / WebSite by `@id`. Sitemap (`next/app/sitemap.ts`)
lists portfolio images and Vimeo videos. Portfolio page titles: `meta.categoryTitles.*` (search keywords, not UI labels).

All content (profile, tool logos, creos, posts, projects) comes from Sanity. `next/public` holds only UI assets
(icons, logo, background, pig). Portfolio category list lives in code (`components/portfolio.tsx`) and must match the
`creo.category` options in `sanity/schemaTypes/creo.ts`.

Data flow: `sanityFetch()` (`next/sanity/fetch.ts`) = `'use cache'` + `cacheTag("sanity")` + `cacheLife("max")`.
Sanity webhook -> `POST /api/revalidate` (needs `SANITY_REVALIDATE_SECRET`, see `next/.env.example`) -> `revalidateTag("sanity", "max")`.
In `next dev`, cached queries survive edits in the Studio until the dev server restarts or the webhook fires.

Planned, not installed yet:

| Layer      | Choice                                                                                             |
| ---------- | -------------------------------------------------------------------------------------------------- |
| Hosting    | Vercel Hobby                                                                                       |
| Post pages | `@portabletext/react` for `post.body`                                                              |
| Video      | Vimeo embeds, 9:16                                                                                 |
| Typography | `@tailwindcss/typography`; code blocks with `@sanity/code-input` + `shiki`                         |
| Validation | Zod for env vars, contact form, revalidate webhook payload (not Sanity content: TypeGen covers it) |
| State      | No state library: RSC + `useState` + URL                                                           |

## Commands

Run from the repo root:

- `bun run dev`: site (port 3000) and studio (port 3333) together
- `bun run dev:web` / `bun run dev:studio`: one of them
- `bun run build`: build both
- `bun run lint`: oxlint
- `bun run format`: oxfmt, writes files
- `bun run format:check`: oxfmt, check only
- `bun run typegen`: re-extract the Sanity schema and regenerate `next/sanity/types.ts` (run after changing schemas or queries)

## Rules (free-tier limits)

1. Pages are static. Publishing in Sanity triggers a webhook to `/api/revalidate` (secret-checked), which calls `revalidateTag`.
2. Images load from the Sanity CDN through a custom loader, not the Vercel image optimizer (Hobby: 5,000 transformations/month).
3. Live preview (`defineLive`) only in Draft Mode, never for public visitors.
4. `SANITY_API_READ_TOKEN` is server-only. Never prefix it with `NEXT_PUBLIC_`. Sanity Free datasets are public: store nothing private there.
5. No video files in `/public`. Embed Vimeo with `?dnt=1` in an `aspect-ratio: 9/16` container.
