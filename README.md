# Portfolio hub

Source for Caesar Phan's portfolio site: Tableau and AI-built dashboards, impact stories, and resume.
The site is unlisted (link-only) and hosted free on Cloudflare.

## Run locally
```bash
npm ci
npm run dev        # http://localhost:4321
npm run verify     # check + build + link check
```

## How it's organized
- `src/content/projects.yml`: every dashboard card (Tableau or AI-built). Validated at build time.
- `src/content/case-studies/`: one Markdown file per impact story.
- `src/lib/site.ts`: name, headline, highlights, links.
- `src/pages/`: Home, Dashboards (+ detail pages), Impact stories (+ detail pages), About, Contact.
- `public/robots.txt`, `public/_headers`: keep crawlers and search engines out.
- `.github/workflows/check.yml`: CI that type-checks, builds, link-checks and runs privacy checks.

Each AI-built project lives in its own private repo with its own data pipeline and Cloudflare Pages site;
this hub only links to it via `projects.yml`.

## Deploy (Cloudflare Workers static assets)
Connected to Cloudflare via Git: every push to `main` builds and deploys automatically.
Build command `npm run build` · Deploy command `npx wrangler deploy` (reads `wrangler.jsonc`, which serves `dist/`).
No environment variables needed: Node comes from `.nvmrc`. `public/_headers` sets the noindex headers.
