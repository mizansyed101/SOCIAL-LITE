"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { 
  LayoutDashboard, 
  Layers, 
  Calendar, 
  BookOpen, 
  History, 
  Settings, 
  LogOut,
  Sparkles,
  User
} from "lucide-react"
import { signOut } from "@/app/login/actions"
import type { User as SupabaseUser } from "@supabase/supabase-js"

const navItems = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Post Queue", href: "/dashboard/queue", icon: Layers },
  { name: "Schedule", href: "/dashboard/schedule", icon: Calendar },
  { name: "AI Context", href: "/dashboard/context", icon: BookOpen },
  { name: "Post History", href: "/dashboard/history", icon: History },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
]

export default function Sidebar({ user }: { user: SupabaseUser | null }) {
  const pathname = usePathname()

  return (
    <aside className="w-[260px] h-screen bg-white border-r border-zinc-100 flex flex-col fixed left-0 top-0 z-40">
      <div className="p-8 flex items-center gap-2">
        <div className="w-8 h-8 bg-gradient-to-tr from-primary to-[#FF8E53] rounded-lg flex items-center justify-center text-white">
          <Sparkles size={18} />
        </div>
        <span className="font-headline font-bold text-xl tracking-tight">Curator</span>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group",
                isActive 
                  ? "bg-pink-50 text-primary" 
                  : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
              )}
            >
              <item.icon size={20} className={cn(isActive ? "text-primary" : "text-zinc-400 group-hover:text-zinc-900")} />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-zinc-100 flex flex-col gap-4">
        {user && (
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-400">
               <User size={16} />
            </div>
            <div className="flex-1 min-w-0">
               <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest truncate">Authorized</p>
               <p className="text-xs font-semibold text-zinc-900 truncate">{user.email}</p>
            </div>
          </div>
        )}
        <button 
          onClick={() => signOut()}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-zinc-500 hover:bg-red-50 hover:text-red-600 transition-all"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  )
}
