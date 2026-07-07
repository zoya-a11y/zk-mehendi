"use client"

import { Bell, Search } from "lucide-react"

interface TopbarProps {
  title: string;
  userName: string;
}

export function Topbar({ title, userName }: TopbarProps) {
  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-zk-primary/10 flex items-center justify-between px-8 sticky top-0 z-30">
      <h1 className="font-heading text-2xl font-bold text-zk-primary">{title}</h1>
      
      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zk-text/50" size={16} />
          <input 
            type="text" 
            placeholder="Search bookings..." 
            className="pl-10 pr-4 py-2 bg-zk-section border-none rounded-full text-sm focus:ring-2 focus:ring-zk-secondary outline-none w-64 text-zk-dark"
          />
        </div>



        <div className="flex items-center gap-3 border-l border-zk-primary/10 pl-6">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-zk-dark leading-tight">{userName}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-zk-primary text-white flex items-center justify-center font-bold shadow-md">
            {userName ? userName.charAt(0) : "U"}
          </div>
        </div>
      </div>
    </header>
  )
}
