import { redirect } from "next/navigation";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { createClient } from "@/lib/supabase/server";
import { getWorkspaces } from "@/services/workspaces";
import { getUserProfile } from "@/services/auth";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const [workspaces, profile] = await Promise.all([getWorkspaces(), getUserProfile()]);

  return (
    <DashboardLayout
      workspaces={workspaces}
      initialWorkspace={workspaces[0] ?? null}
      profile={profile}
    >
      {children}
    </DashboardLayout>
  );
}
