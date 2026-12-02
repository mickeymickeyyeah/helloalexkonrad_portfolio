/*
# Create private PROJECTS table (owner-scoped, sign-in required)

1. New Tables
- `PROJECTS`: the site owner's projects, managed from a password-protected page.
  - `id` (uuid, primary key, auto-generated)
  - `user_id` (uuid, not null, defaults to the signed-in user, references auth users; deleting the user removes their projects)
  - `title` (text, not null) — project name
  - `tags` (text) — short tags/labels
  - `summary` (text) — short description
  - `image_url` (text) — optional image link
  - `project_url` (text) — optional external link
  - `published` (boolean, default false) — whether it may appear publicly later
  - `created_at` (timestamp, default now)
2. Security
- Enable RLS on `PROJECTS`.
- Grant SELECT, INSERT, UPDATE, DELETE to `authenticated` only — the public (anon) gets NO grant, so visitors can never read or touch this table.
- Four separate owner-scoped policies: each signed-in user can only read and change rows where user_id matches their own account.
*/

CREATE TABLE IF NOT EXISTS "PROJECTS" (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  tags text,
  summary text,
  image_url text,
  project_url text,
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE "PROJECTS" ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON "PROJECTS" TO authenticated;

DROP POLICY IF EXISTS "Users can view own projects" ON "PROJECTS";
CREATE POLICY "Users can view own projects"
ON "PROJECTS" FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own projects" ON "PROJECTS";
CREATE POLICY "Users can insert own projects"
ON "PROJECTS" FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own projects" ON "PROJECTS";
CREATE POLICY "Users can update own projects"
ON "PROJECTS" FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own projects" ON "PROJECTS";
CREATE POLICY "Users can delete own projects"
ON "PROJECTS" FOR DELETE
TO authenticated
USING (auth.uid() = user_id);
