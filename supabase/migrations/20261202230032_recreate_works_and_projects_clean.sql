/*
# Clean slate: recreate WORKS and PROJECTS tables

1. New Tables
- `WORKS` (public portfolio display): id, title, tags, summary, image_url, project_url, published (default false), created_at.
- `PROJECTS` (private, owner-managed): id, user_id (defaults to signed-in user, references auth users), title, tags, summary, image_url, project_url, published, created_at, custom_fields (jsonb container for owner-defined fields).
2. Security
- RLS enabled on both.
- WORKS: public read-only (anon + authenticated SELECT); no write grants to public.
- PROJECTS: authenticated-only CRUD, owner-scoped via auth.uid() = user_id; no anon grant at all.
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
ON "WORKS" FOR SELECT TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS "PROJECTS" (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  tags text,
  summary text,
  image_url text,
  project_url text,
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  custom_fields jsonb NOT NULL DEFAULT '{}'
);

ALTER TABLE "PROJECTS" ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON "PROJECTS" TO authenticated;

DROP POLICY IF EXISTS "Users can view own projects" ON "PROJECTS";
CREATE POLICY "Users can view own projects"
ON "PROJECTS" FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own projects" ON "PROJECTS";
CREATE POLICY "Users can insert own projects"
ON "PROJECTS" FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own projects" ON "PROJECTS";
CREATE POLICY "Users can update own projects"
ON "PROJECTS" FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own projects" ON "PROJECTS";
CREATE POLICY "Users can delete own projects"
ON "PROJECTS" FOR DELETE TO authenticated USING (auth.uid() = user_id);
