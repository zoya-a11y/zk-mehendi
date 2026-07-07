"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Calendar, Heart, User, LogOut, Settings, Image as ImageIcon, Users, FileText, MapPin, DollarSign, BarChart } from "lucide-react"
import { signOut } from "next-auth/react"

interface SidebarProps {
  role: "customer" | "admin";
}

const customerLinks = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "My Bookings", href: "/dashboard/bookings", icon: Calendar },
  { name: "Wishlist", href: "/dashboard/wishlist", icon: Heart },
  { name: "Profile", href: "/dashboard/profile", icon: User },
]

const adminLinks = [
  { name: "Overview", href: "/admin", icon: BarChart },
  { name: "Bookings", href: "/admin/bookings", icon: Calendar },
  { name: "Customers", href: "/admin/customers", icon: Users },
  { name: "Gallery CMS", href: "/admin/gallery", icon: ImageIcon },
  { name: "Blog CMS", href: "/admin/blog", icon: FileText },
  { name: "Locations", href: "/admin/locations", icon: MapPin },
  { name: "Payments", href: "/admin/payments", icon: DollarSign },
  { name: "Settings", href: "/admin/settings", icon: Settings },
]

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname()
  const links = role === "admin" ? adminLinks : customerLinks;

  return (
    <aside className="w-64 bg-zk-dark text-white h-screen fixed left-0 top-0 border-r border-white/10 flex flex-col z-40 shadow-2xl">
      <div className="h-20 flex items-center px-6 border-b border-white/10">
        <Link href="/" className="font-heading text-2xl font-bold text-zk-secondary tracking-wider">
          ZK MEHENDI
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2 custom-scrollbar">
        <div className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4 px-2">
          {role === "admin" ? "Admin Panel" : "Client Portal"}
        </div>
        
        {links.map((link) => {
          const isActive = pathname === link.href
          const Icon = link.icon
          
          return (
            <Link 
              key={link.name} 
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? "bg-zk-secondary text-zk-dark font-bold shadow-lg" 
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={18} className={isActive ? "text-zk-dark" : "text-white/50"} />
              <span className="text-sm">{link.name}</span>
            </Link>
          )
        })}
      </div>

      <div className="p-4 border-t border-white/10">
        <button 
          onClick={() => signOut({ callbackUrl: '/' })}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-white/70 hover:bg-white/10 hover:text-red-400 transition-colors"
        >
          <LogOut size={18} />
          <span className="text-sm font-semibold">Logout</span>
        </button>
      </div>
    </aside>
  )
}
