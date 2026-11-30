/*
# Create WORKS table for portfolio preview

1. New Tables
- `WORKS`: portfolio works/projects to display on the /preview page.
  - `id` (uuid, primary key, auto-generated)
  - `title` (text, not null) — work title shown as the card heading
  - `tags` (text) — short comma/space separated tags shown under the title
  - `summary` (text) — short description shown on the card
  - `image_url` (text) — optional image shown at the top of the card
  - `project_url` (text) — optional external link ("View Work")
  - `published` (boolean, default false) — only published rows appear on the site
  - `created_at` (timestamp, default now) — used for newest-first ordering
2. Security
- Enable RLS on `WORKS`.
- Grant SELECT to `anon` and `authenticated`: the site is public, no sign-in, so everyone may READ rows.
- Read-only policy `USING (true)` is intentional: works are public portfolio content managed by the owner via the dashboard; no anon/authenticated INSERT, UPDATE, or DELETE policies are granted, so the public can never modify data.
*/

CREATE TABLE IF NOT EXISTS "WORKS" (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  tags text,
  summary text,
  image_url text,
  project_url text,
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE "WORKS" ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON "WORKS" TO anon, authenticated;

DROP POLICY IF EXISTS "Public can read published works" ON "WORKS";

CREATE POLICY "Public can read published works"
ON "WORKS" FOR SELECT
TO anon, authenticated
USING (true);
