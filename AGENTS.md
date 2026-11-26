<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# nneeeooo-website

Personal site: blog, portfolio and 9:16 videos. SSR, SEO-first.

## Stack

Installed now:

| Layer                     | Choice                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------ |
| Runtime / package manager | Bun (`bun add`, `bun run`; never npm/yarn/pnpm for installs)                         |
| Framework                 | Next.js 16 App Router, React 19 (Server Components by default)                       |
| Language                  | TypeScript, strict                                                                   |
| Styling                   | Tailwind CSS v4                                                                      |
| Lint                      | oxlint (`.oxlintrc.json`: typescript, unicorn, oxc, react, jsx-a11y, nextjs, import) |
| Format                    | oxfmt (`.oxfmtrc.json`, defaults)                                                    |

Planned, not installed yet:

| Layer      | Choice                                                                                               |
| ---------- | ---------------------------------------------------------------------------------------------------- |
| Hosting    | Vercel Hobby                                                                                         |
| CMS        | Sanity Free (blog posts, projects, profile) via `next-sanity`, Sanity TypeGen, `@portabletext/react` |
| Images     | `@sanity/image-url` + custom `next/image` loader                                                     |
| Video      | Vimeo embeds, 9:16                                                                                   |
| Typography | `@tailwindcss/typography`; code blocks with `@sanity/code-input` + `shiki`                           |
| Analytics  | GA4 via `@next/third-parties/google` + consent banner (Consent Mode v2)                              |
| Validation | Zod for env vars, contact form, revalidate webhook payload (not Sanity content: TypeGen covers it)   |
| State      | No state library: RSC + `useState` + URL                                                             |

## Commands

- `bun run dev` / `bun run build` / `bun run start`
- `bun run lint`: oxlint
- `bun run format`: oxfmt, writes files
- `bun run format:check`: oxfmt, check only

## Rules (free-tier limits)

1. Pages are static. Publishing in Sanity triggers a webhook to `/api/revalidate` (secret-checked), which calls `revalidateTag`.
2. Images load from the Sanity CDN through a custom loader, not the Vercel image optimizer (Hobby: 5,000 transformations/month).
3. Live preview (`defineLive`) only in Draft Mode, never for public visitors.
4. `SANITY_API_READ_TOKEN` is server-only. Never prefix it with `NEXT_PUBLIC_`. Sanity Free datasets are public: store nothing private there.
5. No video files in `/public`. Embed Vimeo with `?dnt=1` in an `aspect-ratio: 9/16` container.
