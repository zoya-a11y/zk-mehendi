"use client"

export default function DashboardLoading() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto p-8 animate-pulse">
      <div className="h-48 bg-zk-primary/10 rounded-3xl w-full"></div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 h-64 bg-white/50 rounded-3xl border border-zk-primary/5"></div>
        <div className="h-64 bg-white/50 rounded-3xl border border-zk-primary/5"></div>
      </div>
    </div>
  )
}
