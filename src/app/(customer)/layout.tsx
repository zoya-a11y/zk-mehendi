import { Sidebar } from "@/components/dashboard/Sidebar"
import { Topbar } from "@/components/dashboard/Topbar"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function CustomerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth();
  
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex h-screen bg-zk-background overflow-hidden">
      <Sidebar role="customer" />
      <div className="flex-1 ml-64 flex flex-col h-screen overflow-hidden relative">
        <Topbar title={`Hi ${session?.user?.name?.split(" ")[0] || "Customer"}`} userName={session?.user?.name || "Customer"} />
        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {children}
        </main>
      </div>
    </div>
  )
}
