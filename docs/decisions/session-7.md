# Decisions from session 7 (full text; index in ../../DECISIONS.md)

## 2026-12-11 23:28 PT · Session 7: Revamp layout and dashboard card links

### #23 AI-built cards open the live dashboard; dashboards sit side by side
- 2026-12-11 · In `ProjectCard.astro`, an `ai-built` card with `links.live` links its thumbnail and title straight to `links.live` (same tab), shows a "Live dashboard ↗" pill, and adds a small "About this project →" link to `/dashboards/<id>/`. Tableau cards still open the project page (it holds the click-to-load embed, #13). Dashboard grids use `.grid.dash`: one column on phones, two from 700px. Home Featured shows up to 4; /dashboards/ is one grid with All / Tableau / AI-built filter buttons (shown only with JavaScript and when both types exist; without JS every card shows).
- Why: CP wants one click from a card to a live dashboard, and side-by-side cards. Separate Tableau/AI-built sections with one card each always stacked vertically.
- Rule: a new AI-built project gets the direct link by setting `links.live`; no component change. Keep the "About this project" link whenever the card links elsewhere.

### #24 Visual refresh stays within the existing system
- 2026-12-11 · Plain CSS only (#9), dark default kept (#16). Added theme variables `--accent-2` (teal, AI-built badge), `--accent-2-soft`, `--hero-glow`, `--shadow-hover`; hero glow and pill, stat tiles, card hover lift (off under `prefers-reduced-motion`), type badges as pills, section eyebrows (`.section-head`, `.eyebrow`, `.sr-only` in `theme.css`).
- Why: CP asked for a revamp without a specific direction; this is the low-risk step. A bolder direction (new typeface, layout) is CP's call.
- Rule: new colours go in `theme.css` for both themes; no CSS framework or web font without approval.

### #25 Card labels live in `site.ts`; the AI-built label reads "Python + Claude"
- 2026-12-11 · `typeLabels` in `src/lib/site.ts` maps each project `type` to its visible label (cards, /dashboards/ filter, project page). `ai-built` shows "Python + Claude"; the schema value stays `ai-built`. Titles chosen by CP: "Order-to-Delivery Ops Dashboard" (Tableau) and "Order-to-Delivery Ops Dashboard 2.0" (Python + Claude).
- Why: CP picked these from five options each; one shared map keeps the label the same everywhere.
- Rule: change a label in `typeLabels` only; don't rename the `type` values in `projects.yml`.
