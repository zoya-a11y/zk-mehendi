"use client"

export default function AdminLoading() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto p-8 animate-pulse">
      <div className="h-10 bg-zk-primary/10 rounded-lg w-1/4 mb-6"></div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-32 bg-white/50 rounded-3xl border border-zk-primary/5"></div>
        ))}
      </div>

      <div className="h-96 bg-white/50 rounded-3xl border border-zk-primary/5 mt-8 w-full"></div>
    </div>
  )
}
