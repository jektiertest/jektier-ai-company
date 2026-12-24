# Jektier Ai Company

I don't have a website yet. This is what I want to build first: A website for my business: home, about, services and contact pages.

Ask me what you need to know about my business before you start.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://jektier-ai-company.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a0a00bad-00f2-5d5a-99c1-d89405711f22).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deployment

- **Cloudflare Pages** (the live site): https://jektier-ai-company.pages.dev
  Every push to `main` builds and deploys automatically through
  `.github/workflows/deploy.yml` (GitHub Actions + `wrangler pages deploy`, project
  `jektier-ai-company`). The build runs with `PAGES_BASE=/`, `VITE_STATIC_FORM=1` and
  `VITE_SITE_URL=https://jektier-ai-company.pages.dev`; the two Cloudflare secrets
  (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`) live in the repo's Actions secrets.
`https://jektier-ai-company.pages.dev` is the only official address for this site.
Older copies of it have been taken down on purpose; do not republish or link them.

Do not force-push or rebase `main` — it is connected to Lovable (see `AGENTS.md`).
