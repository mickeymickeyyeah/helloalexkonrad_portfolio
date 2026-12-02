"use client";

import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

type Project = {
  id: string;
  title: string;
  tags: string | null;
  summary: string | null;
  image_url: string | null;
  project_url: string | null;
  published: boolean;
};

type Draft = {
  title: string;
  tags: string;
  summary: string;
  image_url: string;
  project_url: string;
  published: boolean;
};

const emptyDraft: Draft = {
  title: "",
  tags: "",
  summary: "",
  image_url: "",
  project_url: "",
  published: false,
};

function DraftFields({
  draft,
  setDraft,
}: {
  draft: Draft;
  setDraft: (d: Draft) => void;
}) {
  const field =
    "text-neutral-950 placeholder:text-neutral-400 bg-white border-neutral-300";
  return (
    <>
      <div className="grid gap-2">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          className={field}
          value={draft.title}
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          placeholder="Project name"
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="tags">Tags</Label>
        <Input
          id="tags"
          className={field}
          value={draft.tags}
          onChange={(e) => setDraft({ ...draft, tags: e.target.value })}
          placeholder="e.g. web, design, 2026"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="summary">Summary</Label>
        <Input
          id="summary"
          className={field}
          value={draft.summary}
          onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
          placeholder="Short description"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="image_url">Image URL</Label>
        <Input
          id="image_url"
          type="url"
          className={field}
          value={draft.image_url}
          onChange={(e) => setDraft({ ...draft, image_url: e.target.value })}
          placeholder="https://…"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="project_url">Project URL</Label>
        <Input
          id="project_url"
          type="url"
          className={field}
          value={draft.project_url}
          onChange={(e) => setDraft({ ...draft, project_url: e.target.value })}
          placeholder="https://…"
        />
      </div>
      <div className="flex items-center gap-2">
        <Checkbox
          id="published"
          checked={draft.published}
          onCheckedChange={(checked) =>
            setDraft({ ...draft, published: checked === true })
          }
        />
        <Label htmlFor="published">Published</Label>
      </div>
    </>
  );
}

export function ProjectsManager() {
  const supabase = createClient();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [newDraft, setNewDraft] = useState<Draft>(emptyDraft);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<Draft>(emptyDraft);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from("PROJECTS")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      setError(error.message);
    } else {
      setProjects((data ?? []) as Project[]);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function addProject() {
    if (!newDraft.title.trim()) return;
    setSaving(true);
    setError(null);
    const { error } = await supabase.from("PROJECTS").insert({
      title: newDraft.title.trim(),
      tags: newDraft.tags.trim() || null,
      summary: newDraft.summary.trim() || null,
      image_url: newDraft.image_url.trim() || null,
      project_url: newDraft.project_url.trim() || null,
      published: newDraft.published,
    });
    if (error) {
      setError(error.message);
    } else {
      setNewDraft(emptyDraft);
      setAdding(false);
      await load();
    }
    setSaving(false);
  }

  async function saveEdit() {
    if (!editingId || !editDraft.title.trim()) return;
    setSaving(true);
    setError(null);
    const { error } = await supabase
      .from("PROJECTS")
      .update({
        title: editDraft.title.trim(),
        tags: editDraft.tags.trim() || null,
        summary: editDraft.summary.trim() || null,
        image_url: editDraft.image_url.trim() || null,
        project_url: editDraft.project_url.trim() || null,
        published: editDraft.published,
      })
      .eq("id", editingId);
    if (error) {
      setError(error.message);
    } else {
      setEditingId(null);
      await load();
    }
    setSaving(false);
  }

  async function deleteProject(id: string) {
    setSaving(true);
    setError(null);
    const { error } = await supabase.from("PROJECTS").delete().eq("id", id);
    if (error) {
      setError(error.message);
    } else {
      await load();
    }
    setSaving(false);
  }

  function toDraft(p: Project): Draft {
    return {
      title: p.title,
      tags: p.tags ?? "",
      summary: p.summary ?? "",
      image_url: p.image_url ?? "",
      project_url: p.project_url ?? "",
      published: p.published,
    };
  }

  if (loading) {
    return <p className="text-sm text-neutral-500">Loading projects…</p>;
  }

  return (
    <div className="flex flex-col gap-6 w-full">
      {error && <p className="text-sm text-red-500">{error}</p>}

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">
          Projects{" "}
          <span className="text-sm font-normal text-neutral-500">
            ({projects.length})
          </span>
        </h2>
        {!adding && (
          <Button size="sm" onClick={() => setAdding(true)}>
            + New project
          </Button>
        )}
      </div>

      {adding && (
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-5 grid gap-4">
          <h3 className="font-semibold">New project</h3>
          <DraftFields draft={newDraft} setDraft={setNewDraft} />
          <div className="flex gap-2">
            <Button size="sm" onClick={addProject} disabled={saving}>
              {saving ? "Saving…" : "Save"}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setAdding(false);
                setNewDraft(emptyDraft);
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      {projects.length === 0 && !adding ? (
        <p className="text-sm text-neutral-500">
          No projects yet. Click “New project” to add your first one.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {projects.map((p) => (
            <li
              key={p.id}
              className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-5"
            >
              {editingId === p.id ? (
                <div className="grid gap-4">
                  <DraftFields draft={editDraft} setDraft={setEditDraft} />
                  <div className="flex gap-2">
                    <Button size="sm" onClick={saveEdit} disabled={saving}>
                      {saving ? "Saving…" : "Save"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="font-semibold">{p.title}</h3>
                    {p.published ? (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-900/60 text-emerald-300 border border-emerald-800">
                        published
                      </span>
                    ) : (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-400 border border-neutral-700">
                        draft
                      </span>
                    )}
                  </div>
                  {p.tags && (
                    <p className="text-xs text-neutral-400">{p.tags}</p>
                  )}
                  {p.summary && (
                    <p className="text-sm text-neutral-300">{p.summary}</p>
                  )}
                  {p.project_url && (
                    <a
                      href={p.project_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm underline underline-offset-4 text-neutral-200 hover:text-white"
                    >
                      {p.project_url}
                    </a>
                  )}
                  <div className="flex gap-2 mt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingId(p.id);
                        setEditDraft(toDraft(p));
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => deleteProject(p.id)}
                      disabled={saving}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}