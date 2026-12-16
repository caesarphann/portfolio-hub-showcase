# Decisions from session 6 (full text; index in ../../DECISIONS.md)

## 2026-12-11 22:16 PT · Session 6: Milestone 4 of Project 1, publish under the hub

### #20 Service binding serves AI-built dashboards at the hub's address (resolves #19, AMENDS #8)
- 2026-12-11 · `worker/index.ts` (about 50 lines) runs only for `/dashboards/<id>/live` and `/dashboards/<id>/live/*` (`run_worker_first`); every other request is a static file, as before. It strips the prefix and forwards to the service binding named after the id (`ecommerce-ops-dashboard` → `ECOMMERCE_OPS_DASHBOARD`), and puts the prefix back on the project's redirects. An unknown id falls through to the hub's 404 page.
- Why: CP chose one address for visitors, and expects 10–20 projects; a link to a second address or an iframe was the alternative. Each project keeps its own repo and deploy (#4), so a broken project can't take the hub down.
- Rule: adding a project = one `services` line in `wrangler.jsonc` + `links.live: /dashboards/<id>/live/` in `projects.yml`; the script doesn't change. The project builds with that base path and has `workers_dev: false`. The bound Worker must exist before the hub deploys. #8's "no server code" now means "no server code except this router".

### #21 `links.live` accepts a site path; the link checker skips live dashboards
- 2026-12-11 · `src/content.config.ts` allows a full URL or a path like `/dashboards/<id>/live/`. `scripts/check-links.mjs` skips `/dashboards/<id>/live/…` because those pages come from the project's Worker, not `dist/`.
- Why: a relative link keeps visitors on whatever address the hub is served from.
- Rule: other internal links are still checked.

### #22 `previews` block in `wrangler.jsonc` (fixes the failing PR preview builds)
- 2026-12-11 · Workers Builds runs `npx wrangler preview` on PR branches, which fails without a `previews` block; that's why PRs 1 and 2 had red Cloudflare checks while `main` deployed fine. The block repeats the dashboard service bindings because previews don't inherit them.
- Why: found in the build log CP shared (Session 6).
- Rule: adding a project (#20) means one line in `services` **and** one in `previews.services`.
