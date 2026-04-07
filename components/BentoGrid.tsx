"use client"

import { motion } from "framer-motion"

export default function BentoGrid() {
  return (
    <section className="mt-32 space-y-12 max-w-7xl mx-auto px-6">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-serif italic font-bold">Refined Tools for the Modern Creative</h2>
        <p className="text-zinc-500 max-w-2xl mx-auto">
          Our dashboard isn't just about numbers; it's about the feeling of your brand in the digital wild.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-6 h-auto md:h-[600px]">
        {/* Luminous Feed Orchestrator */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="md:col-span-2 lg:col-span-3 bg-white/40 rounded-3xl p-8 flex flex-col justify-between border border-white/20 shadow-sm"
        >
          <div className="space-y-4">
            <span className="px-3 py-1 bg-white text-primary text-xs font-bold rounded-full shadow-sm">NEW FEATURE</span>
            <h3 className="text-3xl font-headline font-bold">Luminous Feed Orchestrator</h3>
            <p className="text-zinc-500">Visualize your entire month's aesthetic before hitting send. Perfect symmetry, every time.</p>
          </div>
          <div className="mt-8 rounded-2xl overflow-hidden aspect-video bg-zinc-100 shadow-inner">
             {/* Placeholder for dashboard preview image */}
             <div className="w-full h-full bg-gradient-to-br from-zinc-50 to-zinc-200 flex items-center justify-center">
                <span className="material-symbols-outlined text-6xl text-zinc-300">grid_view</span>
             </div>
          </div>
        </motion.div>

        {/* The Editorial Pulse */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="md:col-span-2 lg:col-span-3 glass rounded-3xl p-8 border border-white/20"
        >
          <div className="h-full flex flex-col">
            <div className="mb-8">
              <h3 className="text-2xl font-headline font-bold mb-2">The Editorial Pulse</h3>
              <p className="text-zinc-500 text-sm">Deep insights into how your content resonates with the human touch.</p>
            </div>
            
            <div className="flex-grow grid grid-cols-2 gap-4">
              <div className="bg-white/50 rounded-2xl p-4 flex flex-col justify-center items-center text-center shadow-sm">
                <span className="text-4xl font-serif italic text-primary">98%</span>
                <span className="text-xs font-bold text-zinc-400 uppercase mt-1">Sentiment</span>
              </div>
              <div className="bg-white/50 rounded-2xl p-4 flex flex-col justify-center items-center text-center shadow-sm">
                <span className="text-4xl font-serif italic text-[#FF8E53]">2.4m</span>
                <span className="text-xs font-bold text-zinc-400 uppercase mt-1">Impressions</span>
              </div>
              <div className="col-span-2 bg-[#0F0F0F] text-white rounded-2xl p-4 flex items-center justify-between shadow-lg">
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase opacity-60">Next Best Time</span>
                  <span className="text-xl font-headline font-bold">Today, 7:45 PM</span>
                </div>
                <span className="material-symbols-outlined text-3xl text-primary">auto_awesome</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
