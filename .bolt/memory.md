# Project memory

## Product intent & audience

- Personal portfolio site for Alex Konrad, imported from GitHub repo `mickeymickeyyeah/helloalexkonrad_portfolio`.
- Built with Next.js + Supabase; intended as a live, deployable portfolio.
- Audience assumed to be potential clients, employers, and general visitors (not yet confirmed).
- Owner needs a private, password-protected area to manage projects (CRUD) separate from public display.

## Brand personality & voice

- Personal/portfolio tone; specifics not yet inferred.

## Visual design & UX direction

- Next.js framework; modern responsive web app expected.
- Planned pages: hero/intro, projects, about, contact. Awaiting user content and style preferences.
- Protected area at `/protected` renders the projects manager; auth check must be wrapped in a Suspense boundary (Next.js streaming requirement).
- Manager pattern established: per-project "Custom fields" with add/rename/remove, surfaced on project cards.

## Decisions, constraints & rationale

- Project is GitHub-connected: Bolt → GitHub auto-sync; Bolt pulls external changes every ~30s. Deploy target: Vercel (`helloalexkonradportfolio-bq1z34rc8-helloalexkonrad.vercel.app`). Vercel Deployment Protection disabled so the site is publicly accessible.
- Auth: Supabase email/password auth; owner signs in to access `/protected`.
- Single consolidated Bolt-connected Supabase project (`vbltkxfhvsjxaqufonvl.supabase.co`), now **claimed by the user** and verified reachable, tables intact and empty:
  - **WORKS** — public table, readable by all (anon), no site-side writes.
  - **PROJECTS** — private table (name, tags, description, image link, project link, published toggle, custom fields container), RLS-restricted to the signed-in owner.
- Custom fields implemented as a flexible data container per project (not live table-column editing, which can't be done securely from a web page).
- Remaining deploy step (in progress): user sets Vercel env vars `NEXT_PUBLIC_SUPABASE_URL` → `https://vbltkxfhvsjxaqufonvl.supabase.co` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (also `NEXT_PUBLIC_SUPABASE_ANON_KEY` if present), then redeploys; after that a live end-to-end check is planned.
- Cleanup status of the other two Supabase projects (`kljpefdqqablyqgbfcdf` with old WORKS data "Alice im Wunderland"/"Das Leben ein Traum", and `vmqwpflroswawewagdbm`) still unconfirmed; Bolt cannot touch them.

## Open questions & assumptions

- **Awaiting:** confirmation that Vercel env vars are set and site redeployed, then run final live-site verification (site → DB → `/protected` chain).
- Owner must create a new auth account in the rebuilt database before using `/protected`.
- Should "published" projects auto-appear publicly (replacing/alongside old WORKS list)? Custom fields could display publicly — decision pending.
- Confirm portfolio content scope (projects, about, contact, resume, blog?).
- Custom domain ownership unknown; whether "helloalexkonrad" is the final site name is unconfirmed.
- Design direction, branding, and actual portfolio content (bio, projects, links, resume) still not provided.