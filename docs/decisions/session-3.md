# Decisions from session 3 (full text; index in ../../DECISIONS.md)

## 2026-12-11 14:50–17:10 PT · Session 3: Plan Project 1 and lay its foundation

### #17 R2 holds Project 1's raw and processed data (refines #11)
- 2026-12-11 · `raw/` and `processed/` layers live in a Cloudflare R2 bucket as the Python ETL workspace; only aggregated JSON is committed to the project repo.
- Why: CP wanted an intermediary store Python can read and write. R2 is free (10 GB, no egress) and on the same Cloudflare account. D1 and a GitHub data repo were the alternatives.
- Rule: no raw or processed data in any repo. The same bucket is reused by later projects, one prefix per dataset.

### #18 Project decisions live in each project repo
- 2026-12-11 · `caesarphann/ecommerce-ops-dashboard` has its own CLAUDE.md, STATE.md and DECISIONS.md (entries #1–#9: four-question storyline, rules-based insights, any-month comparison, Ops Overview + Analyst Explorer layouts, scorecard conventions).
- Why: keeps the hub log about the hub; each project reads as its own case study (#4).
- Rule: read both logs before proposing project work. Session numbers are shared across the portfolio.

### #19 Serving dashboards under the hub's URL: pending
- 2026-12-11 · CP wants dashboards "hosted on the same website". Recommended: a Workers service binding (the hub forwards `/dashboards/<id>/live/` to the project Worker). Alternatives: an iframe embed, or a link to the project's own address.
- Why: one URL for visitors while keeping #4's isolation.
- Rule: until CP decides, project builds support `BASE_PATH`. Adding a binding means adding a small Worker script to the hub, which changes #8's "no server code" and needs CP's OK.
