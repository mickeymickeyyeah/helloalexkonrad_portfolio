# Project memory

## Product intent & audience

- Personal portfolio site for Alex Konrad, imported from GitHub repo `mickeymickeyyeah/helloalexkonrad_portfolio`.
- Built with Next.js; intended as a live, deployable portfolio.
- Audience assumed to be potential clients, employers, and general visitors (not yet confirmed).

## Brand personality & voice

- Personal/portfolio tone; specifics not yet inferred beyond owner being Alex Konrad.

## Visual design & UX direction

- Next.js framework; modern responsive web app expected.
- Live site redirects once on load (likely to a login or preview page) before displaying content.
- No specific aesthetic, palette, or component decisions observed yet.

## Decisions, constraints & rationale

- Project is GitHub-connected: changes made in Bolt sync to GitHub automatically (non-breaking changes become commits, no manual push).
- Bolt pulls external GitHub changes every ~30 seconds; conflict/retry states surface via the GitHub icon but Bolt-side edits remain saved.
- Deployment target confirmed: Vercel. Live URL: `helloalexkonradportfolio-bq1z34rc8-helloalexkonrad.vercel.app`.
- Deployment pipeline: Bolt → GitHub → Vercel (auto-picks up from GitHub commits).

## Open questions & assumptions

- Confirm portfolio content scope (projects, about, contact, resume, blog?).
- The initial redirect behavior on the live site is unexplained — possibly Vercel preview/auth gating; needs investigation.
- Design direction, branding, and styling preferences not yet provided.
- Whether "helloalexkonrad" is the final site name or placeholder is unconfirmed.