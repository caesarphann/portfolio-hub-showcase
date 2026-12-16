# Session 10 · Portfolio organisation framework

### #29 One Claude project and one repo per portfolio project; the hub only lists (extends #4, #18)
- 2026-12-16 · Each portfolio project gets its own Claude project with its own private repo attached. "Portfolio Site" (this repo) handles only the website and listing finished work. Repo names are subject + type suffix (`-dashboard`, `-ml`, `-pipeline`, e.g. a future `sales-forecast-ml`), tagged with GitHub topics. Every repo carries CLAUDE.md, STATE.md and DECISIONS.md.
- Why: CP has several projects, including future ML work that must stay separate from web code. Per-project context keeps sessions focused and token-light.
- Rule: a reusable `project-template` repo is extracted from Project 1 once it works, not designed up front. Projects can feed each other through published data (e.g. a forecast model's output read by a dashboard), never shared code folders. Publishing to the portfolio is always one `projects.yml` entry (+ one `services` and one `previews.services` line, #20, #22).
