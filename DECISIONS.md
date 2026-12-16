# DECISIONS.md: index (one line per decision)

Full text (date · decision · why · rule) lives in `docs/decisions/session-N.md`, linked below. Open a file only when the task touches that decision.
Append-only: add a new index line here and the full entry in the current session's file. Never delete or rewrite an entry unless CP and Claude overturn it together; then add an `OVERTURNS #n` entry and mark the old line `(overturned by #m)`.

## Session 1 · Plan the portfolio and launch the hub MVP ([full](docs/decisions/session-1.md))
- #1 Audience: senior analyst and analytics manager roles; leadership case studies sort first.
- #2 Naming: "Deprecated GitHub" = caesarphan (link only), "GitHub V2" = caesarphann (all new code).
- #3 No "Kaggle" in names, URLs or titles; credit data sources in project READMEs.
- #4 One hub repo plus one repo per project; the hub only lists via `projects.yml`.
- #5 Link-only and unlisted: robots.txt, `_headers`, robots meta, no sitemap or analytics.
- #6 Phone never published (redacted resume); email assembled in the browser from `emailParts`.
- #7 Hosting on Cloudflare, not GitHub Pages (overturns the earlier Pages plan).
- #8 Deploy via Workers static assets and Workers Builds; keep `wrangler.jsonc` (amended by #20).
- #9 Stack: Astro + TypeScript + plain CSS; ECharts; Python pipelines; approved deps only.
- #10 Content in typed data files validated by Zod; no hard-coded content in pages.
- #11 Project data layers raw → processed → aggregated JSON; validation failure publishes nothing.
- #12 Theme toggle with visible mode label; light default (default overturned by #16).
- #13 Tableau embed is click-to-load with fallbacks and a direct link.
- #14 Continuity via STATE.md + DECISIONS.md + CLAUDE.md; PROJECT_CONTEXT.md retired.


## Session 3 · Plan Project 1 and lay its foundation ([full](docs/decisions/session-3.md))
- #17 R2 bucket holds Project 1 raw and processed data; no data in repos (refines #11).
- #18 Project decisions live in each project repo; read both logs before project work.
- #19 Serving dashboards under the hub URL: pending at the time, resolved by #20.

## Session 6 · Milestone 4 of Project 1, publish under the hub ([full](docs/decisions/session-6.md))
- #20 Service-binding router (`worker/index.ts`) serves `/dashboards/<id>/live/`; new project = `services` line + `links.live` (resolves #19, amends #8).
- #21 `links.live` accepts a site path; link checker skips live-dashboard paths.
- #22 `previews` block in `wrangler.jsonc` fixes PR preview builds; add each new service there too.

## Session 7 · Revamp layout and dashboard card links ([full](docs/decisions/session-7.md))
- #23 AI-built cards link straight to the live dashboard; dashboards in a 2-up grid with filters.
- #24 Visual refresh stays within plain CSS and theme variables; no framework or web font without approval.
- #25 Card labels live in `typeLabels` in `site.ts`; AI-built shows "Python + Claude".

## Session 8 · Replace resume PDF ([full](docs/decisions/session-8.md))
- #26 Cloudflare's GitHub app needs access to every deploying repo; no Workers Builds check within ~2 minutes of a merge means check Repository access first.

## Session 9 · Link hub card to the Insight Hub dashboard ([full](docs/decisions/session-9.md))
- #27 Project 2 card plus `ECOMMERCE_INSIGHT_HUB` binding in `services` and `previews.services`; thumbnails are CP's own screenshots.
- #28 Dashboard cards three per row, newest `updated` first (amends #23).

## Session 10 · Portfolio organisation framework ([full](docs/decisions/session-10.md))
- #29 One Claude project and one private repo per portfolio project, named subject + type suffix; the hub only lists; extract `project-template` from Project 1 once it works (extends #4, #18).

## Session 11 · Homepage redesign ([full](docs/decisions/session-11.md))
- #30 Homepage: Daylight light theme, Soft slate dark theme, gradient-accent hero, new headline/intro, "Impact at a Glance" scorecards.
- #31 Light theme is the default; dark stays available via the toggle (OVERTURNS the dark-default part of the earlier revamp).

## Session 12 · Homepage wording ([full](docs/decisions/session-12.md))
- #32 Two-sentence intro (outcomes, data integrity, stakeholder-ready dashboards, leadership); scorecard heading is just "Key accomplishments" (amends #30).
- #33 "Case studies" renamed "Impact stories" in all visible text (URL `/case-studies/` kept); story titles, summaries and Result lines kept to one short line each.
