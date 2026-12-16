# Decisions from session 1 (full text; index in ../../DECISIONS.md)

## 2026-12-11 10:00–11:30 PT · Session 1: Plan the portfolio and launch the hub site MVP

### #1 Audience and positioning
- 2026-12-11 · The site targets senior analyst **and** analytics manager roles (stakeholders, project leadership, mentoring).
- Why: CP's goal. Leadership evidence is a differentiator.
- Rule: keep leadership case studies sorted first on Home. Don't reposition the site as purely technical.

### #2 Naming: deprecated GitHub vs GitHub V2
- 2026-12-11 · "Deprecated GitHub" = github.com/caesarphan (2FA lost). "GitHub V2" = github.com/caesarphann (all new code).
- Why: CP lost access to the original account.
- Rule: always use these names. Link to deprecated GitHub until GitHub V2 has public work. Never push to the deprecated account.

### #3 No "Kaggle" in names or URLs
- 2026-12-11 · Repo names, addresses and titles describe the subject (for example `ecommerce-ops-dashboard`), never the data source.
- Why: CP's preference. Data sources are credited once in each project README instead.
- Rule: don't suggest names containing "kaggle". Do keep source and license attribution in READMEs.

### #4 Repo layout: hub plus one repo per project (Option 2)
- 2026-12-11 · `portfolio-hub` only lists projects via `src/content/projects.yml`. Each project is its own repo from a template, with its own deploy.
- Why: each project reads as a clean case study, a broken project can't take down the hub, and it scales. A monorepo and a hybrid were rejected.
- Rule: never put project data or pipelines in the hub repo. Adding a project means a new repo plus one `projects.yml` entry.

### #5 Privacy: link-only and unlisted
- 2026-12-11 · Private repos, a random-suffix address, `robots.txt` disallowing all (named AI bots too), `X-Robots-Tag` via `public/_headers`, a robots meta tag, and no sitemap.
- Why: CP wants access by link only and no scraping. Caveat accepted: anyone with the link can still copy the site.
- Rule: never remove those files or tags, add a sitemap or analytics, or make repos public without CP's explicit OK.

### #6 Phone number never published; email obfuscated
- 2026-12-11 · `public/resume.pdf` is redacted (PyMuPDF). Email is stored as `emailParts` and assembled in the browser by `EmailLink.astro`.
- Why: CP's request, plus reducing scraping.
- Rule: redact the phone from any new resume before committing (CI greps for it). Never write the full email address into page HTML.

### #7 Hosting: Cloudflare, not GitHub Pages (OVERTURNS the earlier GitHub Pages plan)
- 2026-12-11 · Hosted free on Cloudflare from private repos. Free GitHub Pages was rejected because it requires public repos.
- Why: privacy (#5) at $0. Netlify/Vercel password protection is paid; Cloudflare Access email PIN was rejected as too much friction for recruiters.
- Rule: don't suggest moving back to GitHub Pages unless repos become public.

### #8 Deploy: Workers static assets via Workers Builds (not Pages)
- 2026-12-11 · Cloudflare created the project as a Worker. `wrangler.jsonc` serves `./dist` (`not_found_handling: 404-page`). Build `npm run build`, deploy `npx wrangler deploy`.
- Why: the first build failed without a wrangler config. Workers is Cloudflare's recommended path for new Git projects. `_headers` works there too.
- Rule: keep `wrangler.jsonc` in every project repo. No environment variables (Node comes from `.nvmrc`). Live address: `<your-worker>.workers.dev`.

### #9 Stack: Astro + TypeScript + plain CSS; ECharts for dashboards; Python for pipelines
- 2026-12-11 · Astro 7 (static, strictest tsconfig), theme CSS variables, Apache ECharts, Python 3 + pandas + pandera, GitHub Actions.
- Why: content-as-files is easy for Claude to edit, it's free, and ECharts covers the Sankey and radial charts from the Tableau view. Observable Framework was rejected (last release March 2026, maintenance risk).
- Rule: approved deps only (astro, typescript, @astrojs/check, @types/node, wrangler). Ask before adding any library.

### #10 Content lives in typed data files
- 2026-12-11 · Cards come from `projects.yml` and case studies from Markdown, both validated by Zod in `src/content.config.ts` (for example, a Tableau entry must have `links.tableau`).
- Why: one-line updates, and a typo fails the build instead of breaking the live site.
- Rule: don't hard-code project or case-study content in pages. Extend the schema instead.

### #11 Data layers and dataset config (for project repos)
- 2026-12-11 · `data/raw` (as downloaded) → `data/processed` (Parquet) → `site/data` (small aggregated JSON + `meta.json`). `datasets/<name>.yml` declares source, license, `mode: direct|pipeline`, refresh and schema.
- Why: supports both direct ingestion and clean/enrich. Validation blocks bad publishes. Fetching runs in Actions (no browser CORS).
- Rule: dashboards load aggregated data only. Validation failure means nothing is published and the last good data stays live.

### #12 Theme: light default, sun/moon toggle labelled with the current mode (default overturned by #16)
- 2026-12-11 · The button shows a sun + "Light mode" or a moon + "Dark mode". The choice is saved in localStorage and an inline head script prevents a flash.
- Why: CP wants light as the default and dark mode clearly discoverable.
- Rule: don't follow the OS color-scheme by default. Keep the visible text label.

### #13 Tableau embed is click-to-load with fallbacks
- 2026-12-11 · Thumbnail first, then "Load interactive dashboard" loads the Embedding API v3, with a status message after 10 s and a direct link always shown. The image falls back to a local placeholder on error.
- Why: Tableau Public can be slow or down. Lazy loading keeps pages fast.
- Rule: don't auto-load Tableau on page load. Keep the direct link.

### #14 Continuity system: STATE.md + DECISIONS.md + CLAUDE.md
- 2026-12-11 · PROJECT_CONTEXT.md was retired. STATE.md (overwritten per milestone) holds the present, DECISIONS.md (append-only) holds history, and CLAUDE.md holds rules plus the session protocol.
- Why: CP's request. Project memory is off, so the repo is the source of truth across sessions.
- Rule: read all three at the start of every session. Timestamp and title every session. Don't recreate PROJECT_CONTEXT.md.
