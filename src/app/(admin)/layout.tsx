import { Sidebar } from "@/components/dashboard/Sidebar"
import { Topbar } from "@/components/dashboard/Topbar"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-zk-background overflow-hidden">
      <Sidebar role="admin" />
      <div className="flex-1 ml-64 flex flex-col h-screen overflow-hidden relative">
        <Topbar title="Admin Dashboard" userName="Zoya (Admin)" />
        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {children}
        </main>
      </div>
    </div>
  )
}
