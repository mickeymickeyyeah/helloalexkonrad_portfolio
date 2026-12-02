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
- **Decision made:** consolidate on the Bolt-connected project (`vbltkxfhvsjxaqufonvl.supabase.co`). Both tables were rebuilt there via SQL (Bolt has direct access) and verified empty:
  - **WORKS** — public table, readable by all (anon), no site-side writes.
  - **PROJECTS** — private table (name, tags, description, image link, project link, published toggle, custom fields container), RLS-restricted to the signed-in owner.
- Custom fields implemented as a flexible data container per project (not live table-column editing, which can't be done securely from a web page).
- Remaining manual step for the user (instructed): update Vercel env vars — `NEXT_PUBLIC_SUPABASE_URL` → `https://vbltkxfhvsjxaqufonvl.supabase.co` and the publishable key from Supabase → Settings → API keys — then redeploy. Alternative (declined so far): keep Vercel pointed at `vmqwpflroswawewagdbm` and manage changes manually via dashboard SQL.
- Cleanup status of the other two Supabase projects (`kljpefdqqablyqgbfcdf` with old WORKS data "Alice im Wunderland"/"Das Leben ein Traum", and `vmqwpflroswawewagdbm`) still unconfirmed; Bolt cannot touch them.

## Open questions & assumptions

- **Awaiting confirmation:** whether user updated the Vercel env vars and redeployed.
- Owner must create a new auth account in the rebuilt database before using `/protected`.
- Should "published" projects auto-appear publicly (replacing/alongside old WORKS list)? Custom fields could display publicly — decision pending.
- Confirm portfolio content scope (projects, about, contact, resume, blog?).
- Custom domain ownership unknown; whether "helloalexkonrad" is the final site name is unconfirmed.
- Design direction, branding, and actual portfolio content (bio, projects, links, resume) still not provided.