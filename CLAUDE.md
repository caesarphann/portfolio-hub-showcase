# CLAUDE.md: how to work on this repo

This is the **hub site** of Caesar Phan's (CP's) portfolio (Astro, static, Cloudflare Workers static assets).
Goal: a free, link-only portfolio that wins senior analyst and analytics manager roles. It shows Tableau work,
AI-built dashboards (built with Claude), and leadership (stakeholders, project leadership, mentoring).

## Session protocol (mandatory, kept lean to save tokens)
1. **Start of every session:** read `STATE.md` (one screen) and this file. Don't read `DECISIONS.md` in full: it is a
   one-line-per-decision index. Open `docs/decisions/session-N.md` (linked from the index) only when the task touches
   that decision. Give CP a short recap only if asked.
2. **One thread per goal.** Name the session "YYYY-MM-DD HH:MM PT · Session N: <purpose>" and keep scope to one milestone.
   Say so when the milestone is done or the context window is filling up.
3. **End-of-session doc update only if something meaningful changed** (shipped work, new decision, new blocker):
   - **STATE.md** is overwritten, kept to about one screen: status, live URLs, constraints, next 3–5 steps. Move the old
     snapshot to `docs/archive/session-N-state.md` first.
   - **DECISIONS.md** is an append-only index: one line per decision (`#n title: one line`). Put the full 3–4 line entry
     (date · decision · why · rule) in `docs/decisions/session-N.md`. Never delete entries unless CP and Claude overturn
     one (then add an `OVERTURNS #n` entry).
4. Before proposing anything, scan the DECISIONS.md index so nothing rejected or solved gets re-suggested.

## Rules
- The site is **unlisted and link-only**. Never remove `public/robots.txt`, `public/_headers`, or the robots
  `<meta>` in `src/layouts/Base.astro`. Never add a sitemap or analytics without approval.
- **Never publish the phone number.** `public/resume.pdf` is the redacted version. CI fails if a phone number appears.
- Contact email lives only in `src/lib/site.ts` as `emailParts` and is assembled in the browser.
- "Deprecated GitHub" = github.com/caesarphan (link target for now). "GitHub V2" = github.com/caesarphann.
- Don't use "Kaggle" in names, URLs or titles; credit data sources in project READMEs.
- Only approved dependencies: astro, typescript, @astrojs/check, @types/node, wrangler (deploy only). Ask before adding anything.
- Strict TypeScript, small components, content in data files (not in page code).
- Every change ends with a short "what to test or verify" list for CP.
- Every list/data view needs an explicit empty state.

## Common edits
| Task | File |
| --- | --- |
| Add/edit a dashboard or project card | `src/content/projects.yml` (schema in `src/content.config.ts`) |
| Add/edit a case study | `src/content/case-studies/<slug>.md` |
| Headline, highlights, links, nav | `src/lib/site.ts` |
| Bio and skills | `src/pages/about.astro` |
| Colours (light/dark) | `src/styles/theme.css` |
| Resume | replace `public/resume.pdf` (phone number removed) |

## Verify before pushing
`npm run verify` (type/content check, build, internal link check). After deploy, open the changed page in
light and dark mode and on a phone-width window.
