import Sidebar from "@/components/Sidebar";
import { createClient } from "@/utils/supabase/server";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const user = supabase ? (await supabase.auth.getUser()).data.user : null;

  return (
    <div className="flex min-h-screen bg-[#FAFAFA]">
      <Sidebar user={user} />
      <div className="flex-1 ml-[260px]">
        {children}
      </div>
    </div>
  );
}
