import { createClient } from "@/lib/supabase/server";

export const revalidate = 60; // Refresh project data every 60 seconds

export default async function PortfolioPage() {
  const supabase = await createClient();

  const { data: projects, error } = await supabase
    .from("projects")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 px-6 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Hero / Intro */}
        <header className="mb-16">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Alex Konrad
          </h1>
          <p className="mt-4 text-lg text-neutral-400 max-w-2xl">
            Welcome to my portfolio. Here is a selection of projects I&apos;ve
            been building and working on.
          </p>
        </header>

        {/* Projects Grid */}
        <section>
          <h2 className="text-xl font-semibold mb-6 text-neutral-200">
            Selected Projects
          </h2>

          {error && (
            <p className="text-red-400 text-sm">
              Could not load projects: {error.message}
            </p>
          )}

          {!projects || projects.length === 0 ? (
            <p className="text-neutral-500">
              No published projects yet. Add rows to your Supabase{" "}
              <code className="text-neutral-300">projects</code> table to see
              them here.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 flex flex-col justify-between hover:border-neutral-700 transition"
                >
                  <div>
                    {project.image_url && (
                      <img
                        src={project.image_url}
                        alt={project.title}
                        className="w-full h-44 object-cover rounded-lg mb-4 bg-neutral-800"
                      />
                    )}
                    <h3 className="text-lg font-semibold text-white">
                      {project.title}
                    </h3>
                    {project.tags && (
                      <p className="text-xs text-neutral-400 mt-1">
                        {project.tags}
                      </p>
                    )}
                    <p className="mt-3 text-sm text-neutral-300 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  {project.project_url && (
                    <a
                      href={project.project_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-block text-sm font-medium text-white underline underline-offset-4 hover:text-neutral-300"
                    >
                      View Project →
                    </a>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
