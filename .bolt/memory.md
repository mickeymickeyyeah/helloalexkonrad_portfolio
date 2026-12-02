# Project memory

## Product intent & audience

- Personal portfolio site for Alex Konrad, imported from GitHub repo `mickeymickeyyeah/helloalexkonrad_portfolio`.
- Built with Next.js + Supabase; intended as a live, deployable portfolio.
- Audience assumed to be potential clients, employers, and general visitors (not yet confirmed).
- Owner needs a private, password-protected area to manage projects (CRUD) separate from public display.

## Brand personality & voice

- Personal/portfolio tone; specifics not yet inferred beyond owner being Alex Konrad.

## Visual design & UX direction

- Next.js framework; modern responsive web app expected.
- Current live homepage is still the default template ("Next.js and Supabase Starter Kit"), not actual portfolio content.
- Planned pages: hero/intro, projects, about, contact. Awaiting user content (projects, bio, links, resume) and style preferences.
- Protected area at `/protected` renders the projects manager; auth check must be wrapped in a Suspense boundary (Next.js streaming requirement).
- Projects manager now includes a per-project "Custom fields" section with "+ Add field", inline rename, and remove controls; custom fields surface on project cards in the manager list.

## Decisions, constraints & rationale

- Project is GitHub-connected: Bolt changes sync to GitHub automatically; Bolt pulls external changes every ~30s.
- Deployment target: Vercel. Live URL: `helloalexkonradportfolio-bq1z34rc8-helloalexkonrad.vercel.app`. Pipeline: Bolt → GitHub → Vercel.
- Custom domains via Vercel Settings → Domains; HTTPS automatic.
- Vercel Deployment Protection was causing login redirects; now disabled — site is publicly accessible.
- Auth: Supabase email/password authentication already existed in the starter kit. Owner signs up once, then signs in to access `/protected`.
- Private PROJECTS table created in Supabase with row-level security: only the signed-in owner can read/write their rows; public cannot see the table.
- PROJECTS table fixed fields: name, tags, description, image link, project link, published toggle.
- Custom fields implemented as a flexible data container per project (not live table-column editing, which can't be done securely from a web page). Owner can add, rename, and remove custom fields (e.g., Year, Role, Client) on each project from the manager UI; values persist.
- Separate public WORKS table exists for what the public portfolio displays; PROJECTS is private/management-only.
- Management page at `/protected` supports add, edit, delete; changes save to the database instantly.
- **Multiple Supabase projects exist** (root cause of "Could not find table" errors):
  - `vbltkxfhvsjxaqufonvl.supabase.co` — Bolt workspace's current connection; PROJECTS table created here.
  - `kljpefdqqablyqgbfcdf.supabase.co` — user's own project where WORKS were entered.
  - `vmqwpflroswawewagdbm.supabase.co` — the Supabase project the deployed Vercel site actually uses (via its env vars). PROJECTS does not exist here, so live site errors.
- Recommended path: consolidate Bolt + Vercel onto the Vercel-connected Supabase (`vmqwpflroswawewagdbm`), recreate tables there. Awaiting user's "yes, switch" confirmation.

## Open questions & assumptions

- **Pending decision:** Consolidate onto the Vercel-connected Supabase project (`vmqwpflroswawewagdbm`)? If yes, recreate PROJECTS + WORKS tables there and switch Bolt's connection. This would also require owner to create a new auth account in that database.
- Should projects marked "published" in the private area automatically appear on the public portfolio (replacing or alongside the existing WORKS list)? Awaiting user decision. Custom fields could be displayed publicly once this is decided.
- Confirm portfolio content scope (projects, about, contact, resume, blog?).
- Whether the user already owns a custom domain (and which registrar) is unknown.
- Design direction, branding, and styling preferences not yet provided.
- Whether "helloalexkonrad" is the final site name or placeholder is unconfirmed.
- User has not yet provided actual portfolio content (bio, projects, links, resume).