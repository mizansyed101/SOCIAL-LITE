"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Sparkles, 
  Quote, 
  TrendingUp, 
  Users, 
  Zap, 
  Globe, 
  CheckCircle2, 
  XCircle,
  Clock,
  ArrowRight
} from "lucide-react"

interface Inspiration {
  id: string;
  title: string;
  content: string;
  url: string;
  status: string;
  createdAt: string;
}

interface Stats {
  reach: number;
  sentiment: string;
  growth: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({ reach: 0, sentiment: "...", growth: 0 });
  const [pending, setPending] = useState<Inspiration[]>([]);
  const [queueCount, setQueueCount] = useState(0);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const [statsRes, inspRes, queueRes] = await Promise.all([
        fetch('/api/stats'),
        fetch('/api/inspiration'),
        fetch('/api/queue')
      ]);
      
      const statsData = await statsRes.json();
      const inspData = await inspRes.json();
      const queueData = await queueRes.json();

      setStats(statsData);
      setPending(inspData);
      setQueueCount(queueData.length);
    } catch (e) {
      console.error("Fetch failed", e);
    }
  }

  const handleApprove = async (id: string, content: string) => {
    setLoadingId(id);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: content, promptId: id })
      });
      const data = await res.json();
      if (data.success) {
        await fetchData();
      }
    } catch (e) {
      alert("Refinement failed. Check logs.");
    } finally {
      setLoadingId(null);
    }
  }

  const handleReject = async (id: string) => {
    // For lite, we just filter from state for immediate feedback
    setPending(prev => prev.filter(p => p.id !== id));
  }

  return (
    <main className="p-8 max-w-7xl mx-auto space-y-12">
      {/* Header Stat Cards */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-6 rounded-3xl border border-white/20 shadow-sm col-span-1 md:col-span-2 flex flex-col justify-between h-48"
        >
           <div className="flex justify-between items-start">
              <div>
                 <h2 className="text-4xl font-serif italic tracking-tight text-primary mb-1 text-balance">Bonjour, Curator</h2>
                 <p className="text-zinc-400 font-light tracking-wide text-[10px] uppercase">Est. April 2026 • Status: Synchronized</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary shrink-0">
                 <Sparkles size={20} />
              </div>
           </div>
           
           <div className="mt-auto flex gap-8">
              <div className="space-y-1">
                 <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest text-nowrap">Current Growth</p>
                 <p className="text-2xl font-serif italic">+{stats.growth}%</p>
              </div>
              <div className="space-y-1">
                 <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest text-nowrap">Core Sentiment</p>
                 <p className="text-2xl font-serif italic capitalize">{stats.sentiment}</p>
              </div>
           </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass p-6 rounded-3xl border border-white/20 shadow-sm flex flex-col justify-between h-48"
        >
           <div className="flex justify-between items-start">
             <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-900">
                <Users size={16} />
             </div>
             <TrendingUp size={16} className="text-green-500" />
           </div>
           <div>
             <p className="text-3xl font-serif tracking-tight">{stats.reach.toLocaleString()}</p>
             <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mt-1">Total Reach</p>
           </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass p-6 rounded-3xl border border-white/20 shadow-sm flex flex-col justify-between h-48"
        >
          <div className="flex justify-between items-start">
             <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-900">
                <Zap size={16} />
             </div>
             <Globe size={16} className="text-blue-500" />
          </div>
          <div>
            <p className="text-3xl font-serif tracking-tight">{queueCount}</p>
            <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mt-1">Scheduled Posts</p>
          </div>
        </motion.div>
      </section>

      {/* Main Content Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Column: Capture Stream */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center px-2">
            <h3 className="text-xl font-serif italic tracking-tight">Pending Inspiration</h3>
            <button className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest hover:text-primary transition-colors">Clear All</button>
          </div>

          <AnimatePresence mode="popLayout" initial={false}>
            {pending.length === 0 ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-24 flex flex-col items-center justify-center glass rounded-3xl border border-white/10 text-zinc-400 text-center px-6"
              >
                <div className="w-16 h-16 rounded-full bg-zinc-50 flex items-center justify-center mb-4 opacity-50">
                  <Quote size={28} />
                </div>
                <p className="text-sm font-medium mb-1">Your stream is empty</p>
                <p className="text-[10px] uppercase tracking-widest opacity-60">Use the extension to capture evocative snippets from across the web.</p>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {pending.map((item) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    layout
                    className="glass group p-6 rounded-3xl border border-white/20 hover:border-primary/20 shadow-sm transition-all relative overflow-hidden flex flex-col md:flex-row justify-between gap-6"
                  >
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <h4 className="text-[10px] font-bold text-zinc-900 leading-tight tracking-widest uppercase truncate max-w-[300px]">{item.title}</h4>
                      </div>
                      <p className="text-sm text-zinc-600 leading-relaxed font-light italic pr-4">
                        "{item.content}"
                      </p>
                      <div className="flex items-center gap-4 pt-1">
                        <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold text-zinc-400 uppercase hover:text-primary transition-colors inline-flex items-center gap-1">
                           Source <Globe size={10} />
                        </a>
                        <span className="text-[10px] font-bold text-zinc-300 uppercase inline-flex items-center gap-1">
                           <Clock size={10} /> {new Date(item.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex md:flex-col gap-2 shrink-0 self-end md:self-start">
                      <button 
                        onClick={() => handleApprove(item.id, item.content)}
                        disabled={loadingId === item.id}
                        className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-md disabled:opacity-50"
                        title="Approve & Refine"
                      >
                        {loadingId === item.id ? (
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <CheckCircle2 size={18} />
                        )}
                      </button>
                      <button 
                        onClick={() => handleReject(item.id)}
                        className="w-10 h-10 rounded-full bg-white text-zinc-400 flex items-center justify-center hover:bg-red-50 hover:text-red-500 active:scale-95 transition-all"
                        title="Dismiss"
                      >
                        <XCircle size={18} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Queue Mini-View */}
        <div className="space-y-6">
           <div className="flex justify-between items-center px-2">
             <h3 className="text-xl font-serif italic tracking-tight">Active Queue</h3>
             <a href="/dashboard/queue" className="text-[10px] font-bold text-primary uppercase tracking-widest hover:opacity-70 transition-all flex items-center gap-1">
               View Full <ArrowRight size={10} />
             </a>
           </div>

           <div className="glass p-8 rounded-3xl border border-white/20 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center text-primary/40">
                 <Zap size={32} />
              </div>
              <div>
                 <p className="text-2xl font-serif tracking-tight">{queueCount}</p>
                 <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">Awaiting Publication</p>
              </div>
              <button className="w-full py-3 bg-[#0F0F0F] text-white rounded-2xl text-xs font-bold shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all">
                Manual Sync
              </button>
           </div>
        </div>
      </section>
    </main>
  )
}
