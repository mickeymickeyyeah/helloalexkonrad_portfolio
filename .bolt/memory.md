# Project memory

## Product intent & audience

- Personal portfolio site for Alex Konrad, imported from GitHub repo `mickeymickeyyeah/helloalexkonrad_portfolio`.
- Built with Next.js; intended as a live, deployable portfolio.
- Audience assumed to be potential clients, employers, and general visitors (not yet confirmed).

## Brand personality & voice

- Personal/portfolio tone; specifics not yet inferred beyond owner being Alex Konrad.

## Visual design & UX direction

- Next.js framework; modern responsive web app expected.
- Current live homepage is still the default template ("Next.js and Supabase Starter Kit"), not actual portfolio content.
- Planned pages: hero/intro, projects, about, contact. Awaiting user content (projects, bio, links, resume) and style preferences.

## Decisions, constraints & rationale

- Project is GitHub-connected: changes made in Bolt sync to GitHub automatically (non-breaking changes become commits, no manual push).
- Bolt pulls external GitHub changes every ~30 seconds; conflict/retry states surface via the GitHub icon but Bolt-side edits remain saved.
- Deployment target confirmed: Vercel. Live URL: `helloalexkonradportfolio-bq1z34rc8-helloalexkonrad.vercel.app`.
- Deployment pipeline: Bolt → GitHub → Vercel (auto-picks up from GitHub commits).
- Custom domains can be added via Vercel Settings → Domains; requires DNS config at the user's registrar. HTTPS is automatic on Vercel.
- Vercel Deployment Protection (Vercel Authentication) was causing a login redirect on the live site. User has now disabled it; site is publicly accessible without login.

## Open questions & assumptions

- Confirm portfolio content scope (projects, about, contact, resume, blog?).
- Whether the user already owns a custom domain (and which registrar) is unknown.
- Design direction, branding, and styling preferences not yet provided.
- Whether "helloalexkonrad" is the final site name or placeholder is unconfirmed.
- User has not yet provided actual portfolio content (bio, projects, links, resume).