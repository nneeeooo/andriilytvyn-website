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

| Layer                     | Choice                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------ |
| Runtime / package manager | Bun (`bun add`, `bun run`; never npm/yarn/pnpm for installs)                         |
| Framework                 | Next.js 16 App Router, React 19 (Server Components by default)                       |
| Language                  | TypeScript, strict                                                                   |
| Styling                   | Tailwind CSS v4                                                                      |
| Lint                      | oxlint (`.oxlintrc.json`: typescript, unicorn, oxc, react, jsx-a11y, nextjs, import) |
| Format                    | oxfmt (`.oxfmtrc.json`, defaults)                                                    |
| CMS                       | Sanity Studio v6 (`sanity/`): schemas `profile`, `post`, `project`; `@sanity/vision` |

Planned, not installed yet:

| Layer      | Choice                                                                                             |
| ---------- | -------------------------------------------------------------------------------------------------- |
| Hosting    | Vercel Hobby                                                                                       |
| CMS in web | Sanity Free plan; site reads it via `next-sanity`, Sanity TypeGen, `@portabletext/react`           |
| Images     | `@sanity/image-url` + custom `next/image` loader                                                   |
| Video      | Vimeo embeds, 9:16                                                                                 |
| Typography | `@tailwindcss/typography`; code blocks with `@sanity/code-input` + `shiki`                         |
| Analytics  | GA4 via `@next/third-parties/google` + consent banner (Consent Mode v2)                            |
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

## Rules (free-tier limits)

1. Pages are static. Publishing in Sanity triggers a webhook to `/api/revalidate` (secret-checked), which calls `revalidateTag`.
2. Images load from the Sanity CDN through a custom loader, not the Vercel image optimizer (Hobby: 5,000 transformations/month).
3. Live preview (`defineLive`) only in Draft Mode, never for public visitors.
4. `SANITY_API_READ_TOKEN` is server-only. Never prefix it with `NEXT_PUBLIC_`. Sanity Free datasets are public: store nothing private there.
5. No video files in `/public`. Embed Vimeo with `?dnt=1` in an `aspect-ratio: 9/16` container.
