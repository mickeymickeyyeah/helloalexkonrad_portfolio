/*
# Add custom fields support to PROJECTS

1. Modified Tables
- `PROJECTS`: adds `custom_fields` (jsonb, not null, default empty object). Stores owner-defined fields as key/value pairs, e.g. {"year": "2025", "role": "Design"} so the owner can create, rename, and remove fields from the management UI without database changes.
2. Security
- No policy or grant changes: the existing authenticated-only owner policies cover the new column automatically.
*/

ALTER TABLE "PROJECTS" ADD COLUMN IF NOT EXISTS custom_fields jsonb NOT NULL DEFAULT '{}';
