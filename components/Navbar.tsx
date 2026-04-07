"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl shadow-sm">
      <nav className="flex justify-between items-center px-8 h-20 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <span 
            className="material-symbols-outlined text-[#FF6B8A]" 
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            auto_awesome
          </span>
          <span className="text-xl font-bold text-zinc-900 font-headline tracking-tight">
            The Curator
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 bg-white/40 px-6 py-2 rounded-full border border-white/20">
          <Link 
            href="#philosophy" 
            className="text-[#FF6B8A] font-semibold border-b-2 border-[#FF6B8A] pb-1 font-headline text-sm"
          >
            Philosophy
          </Link>
          <Link 
            href="#features" 
            className="text-zinc-600 hover:text-zinc-900 transition-all duration-300 font-headline text-sm"
          >
            Features
          </Link>
          <Link 
            href="#pricing" 
            className="text-zinc-600 hover:text-zinc-900 transition-all duration-300 font-headline text-sm"
          >
            Pricing
          </Link>
          <Link 
            href="#privacy" 
            className="text-zinc-600 hover:text-zinc-900 transition-all duration-300 font-headline text-sm"
          >
            Privacy
          </Link>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="px-6 py-2.5 bg-[#0F0F0F] text-white rounded-full font-semibold text-sm hover:scale-95 active:scale-90 transition-all duration-300">
            Join Now
          </button>
        </div>
      </nav>
    </header>
  )
}
