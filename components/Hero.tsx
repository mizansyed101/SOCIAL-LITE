"use client"

import { motion } from "framer-motion"

export default function Hero() {
  return (
    <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left Side Content */}
        <div className="lg:col-span-7 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-2"
          >
            <h2 className="text-2xl md:text-3xl font-bold font-headline text-primary tracking-tight">
              Smart Platform for
            </h2>
            <h1 className="text-6xl md:text-8xl font-serif italic font-bold text-[#0F0F0F] leading-[1.1]">
              Social Media Growth
            </h1>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-zinc-600 max-w-xl leading-relaxed"
          >
            Transform your digital presence from noise to symphony. We treat every post as an editorial masterpiece, crafted for high-end engagement and luminous results.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <button className="px-8 py-4 bg-gradient-to-r from-[#FF6B8A] to-[#FF8E53] text-white rounded-full font-bold text-lg shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
              Start Curating
            </button>
            <button className="px-8 py-4 bg-white/40 backdrop-blur-md border border-white/30 text-zinc-900 rounded-full font-bold text-lg hover:bg-white/60 transition-all">
              View Showcases
            </button>
          </motion.div>

          {/* Feature List */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="pt-12 space-y-6 max-w-md"
          >
            <div className="flex items-start gap-4 pb-6 border-b border-zinc-200/50">
              <div className="w-10 h-10 rounded-full bg-[#FFD6E0] flex items-center justify-center text-[#FF6B8A] shrink-0">
                <span className="material-symbols-outlined">auto_graph</span>
              </div>
              <div>
                <h4 className="font-bold text-zinc-900">Predictive Analytics</h4>
                <p className="text-sm text-zinc-600">Sophisticated forecasting for your next viral moment.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 pb-6 border-b border-zinc-200/50">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                <span className="material-symbols-outlined">schedule</span>
              </div>
              <div>
                <h4 className="font-bold text-zinc-900">Zen Scheduling</h4>
                <p className="text-sm text-zinc-600">Automate your presence without losing your soul.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                <span className="material-symbols-outlined">palette</span>
              </div>
              <div>
                <h4 className="font-bold text-zinc-900">Visual Harmony</h4>
                <p className="text-sm text-zinc-600">Grid orchestration tools for a perfect aesthetic.</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side Visuals */}
        <div className="lg:col-span-5 relative">
          <div className="absolute -top-12 -left-12 w-64 h-64 bg-[#FF6B8A]/10 rounded-full blur-[80px]"></div>
          <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-[#E8D5F0]/30 rounded-full blur-[80px]"></div>
          
          {/* Main Card (to be replaced with ProfileCard component eventually) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass p-8 rounded-3xl border border-white/40 shadow-2xl relative z-10"
          >
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-primary to-orange-400">
                  <div className="w-full h-full rounded-full bg-zinc-200 overflow-hidden border-4 border-white">
                    {/* Placeholder for real image */}
                    <div className="w-full h-full bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center">
                       <span className="material-symbols-outlined text-4xl text-white/50">person</span>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-1 right-1 bg-primary text-white p-1 rounded-full border-2 border-white">
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-zinc-900 mb-1">@elyse_curates</h3>
              <p className="text-zinc-500 font-medium mb-6">Digital Curator & Visionary</p>
              
              <div className="flex gap-6 mb-8">
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-zinc-900">12.4k</span>
                  <span className="text-xs uppercase tracking-widest text-zinc-400">Reach</span>
                </div>
                <div className="w-px h-10 bg-zinc-200"></div>
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-zinc-900">4.8%</span>
                  <span className="text-xs uppercase tracking-widest text-zinc-400">Growth</span>
                </div>
                <div className="w-px h-10 bg-zinc-200"></div>
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-zinc-900">28</span>
                  <span className="text-xs uppercase tracking-widest text-zinc-400">Posts</span>
                </div>
              </div>
              
              <div className="flex gap-4 mb-8">
                <button className="p-3 bg-pink-100/50 text-pink-600 rounded-full hover:bg-pink-100 transition-colors">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                </button>
                <button className="p-3 bg-orange-100/50 text-orange-600 rounded-full hover:bg-orange-100 transition-colors">
                  <span className="material-symbols-outlined">chat_bubble</span>
                </button>
                <button className="p-3 bg-indigo-100/50 text-indigo-600 rounded-full hover:bg-indigo-100 transition-colors">
                  <span className="material-symbols-outlined">send</span>
                </button>
              </div>
              
              <div className="flex flex-wrap justify-center gap-2">
                <span className="px-4 py-2 bg-zinc-900 text-white rounded-full text-sm font-semibold">Analyze Trend</span>
                <span className="px-4 py-2 bg-zinc-900 text-white rounded-full text-sm font-semibold">Post Now</span>
              </div>
            </div>
          </motion.div>

          {/* Floating Element */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="absolute -bottom-6 -right-6 md:-right-12 glass p-4 rounded-2xl border border-white/40 shadow-xl z-20 max-w-[200px]"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="material-symbols-outlined text-primary">trending_up</span>
              <span className="text-xs font-bold text-zinc-900 uppercase tracking-tight">Real-time Pulse</span>
            </div>
            <div className="h-16 w-full bg-pink-100/30 rounded-lg flex items-end justify-between px-2 pb-2">
              <div className="w-2 h-4 bg-primary/40 rounded-full"></div>
              <div className="w-2 h-8 bg-primary/40 rounded-full"></div>
              <div className="w-2 h-6 bg-primary/40 rounded-full"></div>
              <div className="w-2 h-10 bg-primary/80 rounded-full"></div>
              <div className="w-2 h-5 bg-primary/40 rounded-full"></div>
              <div className="w-2 h-9 bg-primary/60 rounded-full"></div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
