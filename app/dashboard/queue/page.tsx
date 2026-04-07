"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Calendar, Clock, Edit2, Trash2, CheckCircle2, Zap } from "lucide-react"

interface QueueItem {
  id: string;
  inspirationId: string;
  content: string;
  platform: string;
  status: string;
  scheduledTime: string;
}

export default function QueuePage() {
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQueue();
  }, []);

  async function fetchQueue() {
    try {
      const res = await fetch('/api/queue');
      const data = await res.json();
      setQueue(data);
    } catch (e) {
      console.error("Failed to fetch queue", e);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      const res = await fetch('/api/queue', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      if (res.ok) {
        setQueue(prev => prev.filter(item => item.id !== id));
      }
    } catch (e) {
      alert("Delete failed.");
    }
  }

  return (
    <main className="p-8 max-w-5xl mx-auto space-y-10">
      <section className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-serif italic tracking-tight text-primary mb-1">Post Queue</h2>
          <p className="text-zinc-400 font-light tracking-wide text-xs uppercase">Content Pipeline • {queue.length} Active</p>
        </div>
        <div className="flex gap-4">
           <button className="px-6 py-2 border border-zinc-200 rounded-full text-sm font-bold text-zinc-500 hover:bg-zinc-50 transition-all">
             Pause All
           </button>
           <button className="px-6 py-2 bg-[#0F0F0F] text-white rounded-full text-sm font-bold shadow-lg hover:scale-105 transition-all">
             New Post
           </button>
        </div>
      </section>

      <section className="space-y-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {queue.length === 0 ? (
            <motion.div 
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-24 flex flex-col items-center justify-center border-2 border-dashed border-zinc-100 rounded-[40px] text-zinc-400 text-center"
            >
               <Clock size={48} className="mb-4 opacity-20" />
               <p className="text-sm font-medium">No posts scheduled for this week</p>
               <p className="text-[10px] uppercase tracking-widest mt-1 opacity-60">Success favors the consistent. Go curate some excellence.</p>
            </motion.div>
          ) : (
            queue.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                layout
                className="group glass p-8 rounded-[40px] border border-white/40 shadow-sm flex gap-6 items-start hover:border-primary/20 transition-all"
              >
                <div className="w-16 flex flex-col items-center justify-center pt-1 shrink-0">
                   <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                      <Zap size={20} />
                   </div>
                   <div className="w-px h-16 bg-zinc-100 my-4 group-last:hidden"></div>
                </div>

                <div className="flex-1 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-[10px] font-bold text-zinc-900 uppercase tracking-widest">
                          {new Date(item.scheduledTime).toLocaleString('en-US', { weekday: 'long', hour: 'numeric', minute: '2-digit' })}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-zinc-900 text-[8px] text-white uppercase font-bold tracking-[0.2em]">{item.platform}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[9px] text-green-600 font-bold uppercase tracking-widest bg-green-50 w-fit px-2 py-0.5 rounded-full">
                        <CheckCircle2 size={10} />
                        Refinement Verified
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2.5 rounded-full hover:bg-zinc-100 text-zinc-400 transition-colors">
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(item.id)}
                        className="p-2.5 rounded-full hover:bg-red-50 text-zinc-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  <p className="text-base text-zinc-800 leading-relaxed italic font-light pr-12">
                    "{item.content}"
                  </p>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </section>
    </main>
  )
}
