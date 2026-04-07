"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, Mail, Lock, ArrowRight, Circle, Globe, ShieldAlert, Loader2, CheckCircle2 } from "lucide-react"
import { login, signup } from "./actions"

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    setLoading(true)
    setError(null)
    
    try {
      if (mode === "login") {
        const result = await login(formData)
        if (result?.error) setError(result.error)
      } else {
        const result = await signup(formData)
        if (result?.error) {
          setError(result.error)
        } else if (result?.success) {
          setSuccess(result.success)
        }
      }
    } catch (err) {
      setError("An unexpected error occurred.")
    } finally {
      setLoading(false)
    }
  }

  // Developer Bypass for no keys
  const handleMockLogin = () => {
    document.cookie = "mock_session=true; path=/; max-age=2592000" // 30 days
    window.location.href = '/dashboard'
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_#FFB8D9_0%,_transparent_25%),_radial-gradient(circle_at_bottom_left,_#F0ABFC_0%,_transparent_25%)]">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ x: [0, 50, -50, 0], y: [0, 50, -50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ x: [0, -40, 40, 0], y: [0, -30, 30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 -left-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 rounded-[24px] bg-white shadow-xl shadow-primary/10 flex items-center justify-center text-primary mb-6 border border-white">
            <Sparkles size={32} />
          </div>
          <h1 className="text-3xl font-serif italic tracking-tight text-zinc-900 mb-2">SocialPilot Lite</h1>
          <p className="text-zinc-400 text-sm font-light uppercase tracking-widest">Digital Curation Suite</p>
        </div>

        <div className="glass p-10 rounded-[48px] border border-white/60 shadow-2xl relative overflow-hidden">
          <AnimatePresence mode="wait">
             <motion.form 
               key={mode}
               initial={{ opacity: 0, x: mode === "login" ? -20 : 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: mode === "login" ? 20 : -20 }}
               onSubmit={handleFormSubmit}
               className="space-y-6"
             >
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 pl-4">Digital Address</label>
                    <div className="relative group">
                       <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-primary transition-colors" size={18} />
                       <input 
                         name="email"
                         type="email" 
                         required
                         placeholder="email@example.com"
                         className="w-full pl-12 pr-6 py-4 rounded-3xl bg-zinc-50/50 border border-zinc-100/50 focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary/20 transition-all text-sm outline-none"
                       />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 pl-4">Access Secret</label>
                    <div className="relative group">
                       <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-primary transition-colors" size={18} />
                       <input 
                         name="password"
                         type="password" 
                         required
                         placeholder="••••••••"
                         className="w-full pl-12 pr-6 py-4 rounded-3xl bg-zinc-50/50 border border-zinc-100/50 focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary/20 transition-all text-sm outline-none"
                       />
                    </div>
                  </div>
                </div>

                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-2xl bg-red-50 border border-red-100 flex gap-3 items-center text-red-600 text-xs font-medium"
                  >
                    <ShieldAlert size={14} className="shrink-0" />
                    {error}
                  </motion.div>
                )}

                {success && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-2xl bg-green-50 border border-green-100 flex gap-3 items-center text-green-600 text-xs font-medium"
                  >
                    <CheckCircle2 size={14} className="shrink-0" />
                    {success}
                  </motion.div>
                )}

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-primary text-white rounded-3xl font-bold text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                >
                  {loading ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <>
                      {mode === "login" ? "Enter Dashboard" : "Create Identity"}
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
             </motion.form>
          </AnimatePresence>

          <div className="mt-8 pt-8 border-t border-zinc-100/50 flex flex-col gap-4">
             <div className="flex gap-3">
               <button className="flex-1 py-3 px-4 rounded-2xl bg-white border border-zinc-100 flex items-center justify-center gap-2 text-xs font-bold text-zinc-600 hover:bg-zinc-50 transition-all opacity-50 cursor-not-allowed" title="Supabase configuration required">
                 <Circle size={16} /> GitHub
               </button>
               <button className="flex-1 py-3 px-4 rounded-2xl bg-white border border-zinc-100 flex items-center justify-center gap-2 text-xs font-bold text-zinc-600 hover:bg-zinc-50 transition-all opacity-50 cursor-not-allowed" title="Supabase configuration required">
                 <Globe size={16} /> Google
               </button>
             </div>

             <div className="flex justify-center flex-col items-center gap-4">
                <button 
                  onClick={() => setMode(mode === "login" ? "signup" : "login")}
                  className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 hover:text-primary transition-colors"
                >
                  {mode === "login" ? "I need a new account" : "I already have access"}
                </button>
                
                {/* Developer Emergency Exit */}
                <button 
                  onClick={handleMockLogin}
                  className="text-[9px] font-bold text-zinc-300 hover:text-zinc-400 border-b border-zinc-200"
                >
                  Continue without authentication (Dev Mode)
                </button>
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
