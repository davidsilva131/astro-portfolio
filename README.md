# jdsc.site

Personal portfolio of Juan David Silva, a software developer. Built with [Astro](https://astro.build) 6, [Tailwind CSS](https://tailwindcss.com) 4, and TypeScript, and deployed as a static site on Cloudflare Pages at [jdsc.site](https://jdsc.site).

## Sections

- Hero and contact links
- Stack, grouped into six categories
- Experience
- Things I've Built: projects synced from public GitHub repositories at build time, plus curated entries for private and client work
- CV downloads in English and Spanish
- Light and dark themes

## Commands

Requires Node 22.12 or newer and pnpm.

| Command        | Action                                   |
| -------------- | ---------------------------------------- |
| `pnpm install` | Install dependencies                     |
| `pnpm dev`     | Start the dev server at `localhost:4321` |
| `pnpm build`   | Build the static site to `dist/`         |
| `pnpm preview` | Preview the production build locally     |

## How projects are sourced

`src/data/projects.ts` fetches the public repositories of the GitHub account at build time, filters out forks and archived repos, and merges curated entries from `src/data/curated-projects.ts`. If the GitHub API is unreachable, the build falls back to standalone curated entries only. An optional `GITHUB_TOKEN` or `GH_TOKEN` environment variable raises the API rate limit; no environment variables are required.

A scheduled GitHub Actions workflow triggers a Cloudflare Pages deploy hook daily, so new repositories appear without code changes.

## Docs

- `CONTEXT.md`: domain glossary
- `docs/adr/`: architecture decisions
