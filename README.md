<p align="center">
  <img src="docs/cover.webp" alt="Andrii Lytvyn" width="720">
</p>

<h1 align="center">Andrii Lytvyn — personal website</h1>

<p align="center">
  Portfolio of ad creatives and AI video, side projects and a blog.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Bun-000000?style=flat&logo=bun&logoColor=white" alt="Bun">
  <img src="https://img.shields.io/badge/Next.js_16-000000?style=flat&logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/-React_19-2b2b2b?style=flat&logo=react&logoColor=white&labelColor=149ECA" alt="React 19">
  <img src="https://img.shields.io/badge/-Tailwind_CSS_v4-2b2b2b?style=flat&logo=tailwindcss&logoColor=white&labelColor=06B6D4" alt="Tailwind CSS v4">
  <img src="https://img.shields.io/badge/Sanity-F03E2F?style=flat&logo=sanity&logoColor=white" alt="Sanity">
  <img src="https://img.shields.io/badge/-Vimeo-2b2b2b?style=flat&logo=vimeo&logoColor=white&labelColor=1AB7EA" alt="Vimeo">
  <img src="docs/oxlint-badge.svg" alt="oxlint">
  <img src="https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white" alt="Vercel">
</p>

---

## What's inside

- **Portfolio**: AI video (Vimeo), static creatives, AI images, posters and stickers, in a
  masonry grid with category filters and sort order.
- **Projects**: side projects with stack logos and links.
- **Blog**: posts list with search and sort (hidden from the nav for now).
- **Home**: bio, tools and a handful of pigs. 🐷

Responsive from phone to wide desktop, with a phone menu built from the Figma mobile designs.

## Stack

| Layer   | Choice                                                               |
| ------- | -------------------------------------------------------------------- |
| Web     | Next.js 16 App Router, React 19 Server Components, `cacheComponents` |
| Styling | Tailwind CSS v4, Geist + Stretch Pro                                 |
| Content | Sanity Studio v6, GROQ queries typed with Sanity TypeGen             |
| Images  | Sanity CDN through a custom `next/image` loader                      |
| Video   | Vimeo embeds, loaded on click, `dnt=1`                               |
| Tooling | Bun workspaces, oxlint, oxfmt                                        |
| Hosting | Vercel                                                               |

## Structure

```
next/     @nneeeooo/web     — the site
sanity/   @nneeeooo/studio  — Sanity Studio (project 5zmqw6cj, dataset production)
docs/     README assets
```

## Getting started

```bash
bun install
bun run dev          # site on :3000 and studio on :3333
```

Copy `next/.env.example` to `next/.env.local` and fill it in.

## Commands

| Command              | What it does                                        |
| -------------------- | --------------------------------------------------- |
| `bun run dev`        | Site and studio together                            |
| `bun run dev:web`    | Site only                                           |
| `bun run dev:studio` | Studio only                                         |
| `bun run build`      | Build both                                          |
| `bun run lint`       | oxlint                                              |
| `bun run format`     | oxfmt                                               |
| `bun run typegen`    | Regenerate Sanity types after schema or query edits |

## How content updates

Pages are static. Publishing in Sanity calls a webhook on `/api/revalidate` (checked with
`SANITY_REVALIDATE_SECRET`), which revalidates the cached queries, so the site updates without a
redeploy.

## Deploy

On Vercel, set the project **Root Directory** to `next` (its `vercel.json` sets up Bun, the region
and headers), add the env vars, and point the Sanity webhook at
`https://<domain>/api/revalidate`.

## License

Code © Andrii Lytvyn. Portfolio works and images belong to their respective owners; see the
site's Copyright Notice.
