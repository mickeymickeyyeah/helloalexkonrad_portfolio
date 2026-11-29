import { createClient } from "@/lib/supabase/server";
import { Suspense } from "react";

async function WorksList() {
  const supabase = await createClient();

  const { data: works, error } = await supabase
    .from("WORKS")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <p className="text-red-400 text-sm">
        Could not load works: {error.message}
      </p>
    );
  }

  if (!works || works.length === 0) {
    return (
      <p className="text-neutral-500">
        No published works yet. Add rows to your Supabase{" "}
        <code className="text-neutral-300">WORKS</code> table to see them here.
      </p>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {works.map((work) => (
        <article
          key={work.id}
          className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 flex flex-col justify-between hover:border-neutral-700 transition"
        >
          <div>
            {work.image_url && (
              <img
                src={work.image_url}
                alt={work.title}
                className="w-full h-44 object-cover rounded-lg mb-4 bg-neutral-800"
              />
            )}
            <h3 className="text-lg font-semibold text-white">{work.title}</h3>
            {work.tags && (
              <p className="text-xs text-neutral-400 mt-1">{work.tags}</p>
            )}
            <p className="mt-3 text-sm text-neutral-300 leading-relaxed">
              {work.summary}
            </p>
          </div>

          {work.project_url && (
            <a
              href={work.project_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-sm font-medium text-white underline underline-offset-4 hover:text-neutral-300"
            >
              View Work →
            </a>
          )}
        </article>
      ))}
    </div>
  );
}

export default function PreviewPortfolioPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <header className="mb-16">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Alex Konrad
          </h1>
          <p className="mt-4 text-lg text-neutral-400 max-w-2xl">
            Welcome to my portfolio. Here is a selection of projects I&apos;ve
            been building and working on.
          </p>
        </header>

        <section>
          <h2 className="text-xl font-semibold mb-6 text-neutral-200">
            WORKS
          </h2>
          <Suspense
            fallback={<p className="text-neutral-500">Loading works...</p>}
          >
            <WorksList />
          </Suspense>
        </section>
      </div>
    </main>
  );
}
