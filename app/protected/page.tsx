import { redirect } from "next/navigation";
import { Suspense } from "react";

import { createClient } from "@/lib/supabase/server";
import { ProjectsManager } from "@/components/projects-manager";

async function AuthGate({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return <>{children}</>;
}

export default function ProtectedPage() {
  return (
    <div className="flex-1 w-full flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold">Your projects</h1>
        <p className="text-sm text-neutral-400 mt-1">
          Only you can see this page. Add, edit, or remove your projects here.
        </p>
      </div>
      <Suspense fallback={<p className="text-sm text-neutral-500">Loading…</p>}>
        <AuthGate>
          <ProjectsManager />
        </AuthGate>
      </Suspense>
    </div>
  );
}
