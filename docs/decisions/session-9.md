# Decisions from session 9 (full text; index in ../../DECISIONS.md)

## 2026-12-16 07:40 UTC · Session 9: Link hub card to the Insight Hub dashboard

### #27 Project 2 card and service binding added; thumbnail is CP's screenshot
- 2026-12-16 · Added `ECOMMERCE_INSIGHT_HUB` → Worker `ecommerce-insight-hub` to `services` and `previews.services`, and an `ai-built` card with `links.live: /dashboards/ecommerce-insight-hub/live/` (#20, #22, #23). The thumbnail is CP's Executive summary light-mode screenshot, cropped to 16:10 from the top and resized to 1280×800 (`public/images/ecommerce-insight-hub-exec-summary.webp`).
- Why: the router needed no script change; the binding name follows the id (#20). The Insight Hub repo already builds with that base path and has `workers_dev: false`.
- Rule: the bound Worker must exist before the hub deploys. Thumbnails are always CP's own screenshots.

### #28 Dashboard cards: three per row, newest first (AMENDS #23)
- 2026-12-16 · `.grid.dash` is one column on phones, two from 700px and three from 1000px. Home Featured (now up to 6) and /dashboards/ sort by `updated`, newest on the left, then by `order`.
- Why: CP wants all dashboards side by side, most recent on the left. `order` no longer sets the display order unless dates tie.
- Rule: bump a project's `updated` date when it gets a meaningful change; that moves its card.
