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
- Auth: Supabase email/password auth from starter kit; owner signs in to access `/protected`.
- Data model agreed (pre-wipe): private PROJECTS table (name, tags, description, image link, project link, published toggle, custom fields container) for management; separate public WORKS table for portfolio display; RLS so only the signed-in owner can read/write private rows.
- Custom fields implemented as a flexible data container per project (not live table-column editing, which can't be done securely from a web page).
- **Clean slate chosen:** all tables in the Bolt-connected database (`vbltkxfhvsjxaqufonvl.supabase.co`) were dropped (both PROJECTS and WORKS confirmed empty). Structural changes can't be done from the web securely, so rebuild requires SQL here.
- **Multiple Supabase projects exist** (root cause of earlier "Could not find table" errors):
  - `vbltkxfhvsjxaqufonvl` — Bolt-connected; now emptied.
  - `kljpefdqqablyqgbfcdf` — user's own project (had WORKS data: "Alice im Wunderland", "Das Leben ein Traum").
  - `vmqwpflroswawewagdbm` — the project the deployed Vercel site's env vars point at; had errors since PROJECTS didn't exist there.
- Bolt cannot touch the other two projects; user was given dashboard/SQL instructions to delete there if desired.
- Two consolidation options presented to user: (a) keep Vercel pointed at `vmqwpflroswawewagdbm` (requires manual SQL in dashboard for structural changes), or (b) update Vercel env vars (`NEXT_PUBLIC_SUPABASE_URL` + publishable key) to point back to the Bolt-connected project, then redeploy — preferred long-term since Bolt can then manage everything directly.

## Open questions & assumptions

- **Pending decision:** which Supabase project to standardize on — point Vercel at the Bolt-connected DB (recommended) or keep `vmqwpflroswawewagdbm`.
- **Pending:** whether user manually deleted tables in the other two Supabase projects; old data ("Alice im Wunderland", "Das Leben ein Traum", "First Portfolio Project") may be permanently lost once confirmed.
- Rebuild plan after decision: recreate public works + private projects (with custom fields) tables; owner must create a new auth account in whichever DB is chosen.
- Should "published" projects auto-appear publicly (replacing/alongside old WORKS list)? Awaiting decision; custom fields could display publicly.
- Confirm portfolio content scope (projects, about, contact, resume, blog?).
- Custom domain ownership unknown; whether "helloalexkonrad" is the final site name is unconfirmed.
- Design direction, branding, and actual portfolio content (bio, projects, links, resume) still not provided.