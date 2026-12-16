# Decisions from session 8 (full text; index in ../../DECISIONS.md)

## 2026-12-15 16:30 PT · Session 8: Replace resume PDF

### #26 Cloudflare's GitHub app must have access to every repo that deploys
- 2026-12-15 · After PRs 10 and 11 merged, Cloudflare built PR 10 only; the later merges never built because the Cloudflare GitHub app was limited to one other repo (`ecommerce-insight-hub`) and `portfolio-hub` was not in its list. CP set the app's Repository access to all repositories.
- Why: a missing build shows no error in GitHub; the only sign was no "Workers Builds" check on the merge commit and no new row under Deployments.
- Rule: if a merge to `main` shows no Workers Builds check within about 2 minutes, check Cloudflare Builds settings and the GitHub app's Repository access before debugging the code.
