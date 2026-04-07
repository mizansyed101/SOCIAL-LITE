"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, Save, UserCircle, MessageSquare, Info, Plus, X } from "lucide-react"

export default function ContextPage() {
  const [voiceTitle, setVoiceTitle] = useState("Minimalist")
  const [description, setDescription] = useState("")
  const [keywords, setKeywords] = useState<string[]>([])
  const [newKeyword, setNewKeyword] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">("idle")

  useEffect(() => {
    fetch('/api/profile')
      .then(res => res.json())
      .then(data => {
        setVoiceTitle(data.voiceTitle || "Minimalist")
        setDescription(data.description || "")
        setKeywords(data.keywords || [])
      })
  }, [])

  const handleSave = async () => {
    setIsSaving(true)
    setSaveStatus("idle")
    try {
      const res = await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ voiceTitle, description, keywords })
      })
      if (res.ok) {
        setSaveStatus("success")
        setTimeout(() => setSaveStatus("idle"), 3000)
      } else {
        setSaveStatus("error")
      }
    } catch (e) {
      setSaveStatus("error")
    } finally {
      setIsSaving(false)
    }
  }

  const addKeyword = () => {
    if (newKeyword && !keywords.includes(newKeyword)) {
      setKeywords([...keywords, newKeyword])
      setNewKeyword("")
    }
  }

  const removeKeyword = (word: string) => {
    setKeywords(keywords.filter(k => k !== word))
  }

  return (
    <main className="p-8 max-w-4xl mx-auto space-y-10">
      <section className="flex justify-between items-center bg-white/50 backdrop-blur-xl p-6 rounded-[32px] border border-white/40 sticky top-4 z-50 shadow-sm">
        <div>
          <h2 className="text-4xl font-serif italic tracking-tight text-primary mb-1">Digital Soul</h2>
          <p className="text-zinc-400 font-light tracking-wide text-[10px] uppercase">Curator Tuning • {saveStatus === 'success' ? 'Synchronized' : 'Drafting'}</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-full font-bold text-sm shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
        >
          {isSaving ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Save size={16} />
              {saveStatus === 'success' ? 'Saved' : 'Save Profile'}
            </>
          )}
        </button>
      </section>

      <section className="grid grid-cols-1 gap-8 pt-4">
        {/* Voice Profile Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-10 rounded-[40px] border border-white/40 shadow-sm space-y-10"
        >
          <div className="flex items-center gap-4 text-primary">
            <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center">
              <UserCircle size={28} />
            </div>
            <div>
              <h3 className="text-xl font-bold font-headline">The Archetype</h3>
              <p className="text-[10px] uppercase tracking-widest text-zinc-400">Tone & Perspective</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 pl-1">Primary Voice</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {["Minimalist", "Philosophical", "Energetic", "Technical"].map((voice) => (
                  <button 
                    key={voice}
                    onClick={() => setVoiceTitle(voice)}
                    className={`py-4 px-4 rounded-3xl border text-xs font-bold tracking-tight transition-all text-center ${
                      voiceTitle === voice 
                        ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105' 
                        : 'bg-zinc-50 border-zinc-100 text-zinc-500 hover:border-primary/20 hover:bg-primary/5'
                    }`}
                  >
                    {voice}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 pl-1">Persona Description</label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="I am a curator of minimalist architecture and digital philosophy. My tone is measured, inquisitive, and aesthetic..."
                className="w-full h-40 p-6 rounded-[32px] bg-zinc-50 border-none focus:ring-4 focus:ring-primary/10 transition-all italic text-sm text-zinc-600 leading-relaxed shadow-inner"
              />
            </div>
          </div>
        </motion.div>

        {/* Curation Topics */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass p-10 rounded-[40px] border border-white/40 shadow-sm space-y-10"
        >
          <div className="flex items-center gap-4 text-primary">
            <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center">
              <Sparkles size={28} />
            </div>
            <div>
              <h3 className="text-xl font-bold font-headline">Editorial Focus</h3>
              <p className="text-[10px] uppercase tracking-widest text-zinc-400">Contextual Keywords</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 pl-1">Monitored Topics</label>
              <div className="flex flex-wrap gap-3">
                <AnimatePresence>
                  {keywords.map((topic) => (
                    <motion.div 
                      key={topic}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      className="flex items-center gap-2 py-2.5 px-5 rounded-full bg-white text-[11px] font-bold text-primary border border-primary/10 shadow-sm"
                    >
                      {topic}
                      <button 
                        onClick={() => removeKeyword(topic)}
                        className="hover:text-red-500 transition-colors p-0.5"
                      >
                        <X size={12} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                <div className="flex items-center gap-2">
                  <input 
                    type="text" 
                    value={newKeyword}
                    onChange={(e) => setNewKeyword(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addKeyword()}
                    placeholder="Add focus area..."
                    className="py-2.5 px-5 rounded-full border border-dashed border-zinc-200 text-xs font-bold bg-transparent focus:border-primary focus:ring-0 transition-all w-40"
                  />
                  <button 
                    onClick={addKeyword}
                    className="p-2.5 rounded-full bg-zinc-900 text-white hover:scale-110 active:scale-95 transition-all shadow-md"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>

            <div className="p-6 bg-primary/5 rounded-[32px] border border-primary/10 flex gap-5 items-start">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                <Info className="text-primary" size={20} />
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed font-medium pt-1">
                The **Aura Curator** uses these topics to filter noise and cross-reference inspiration across the high-fidelity web to draft your daily editorial posts. 
                <span className="block mt-1 font-bold italic opacity-60 italic">Updating these will immediately reset the AI's contextual priority.</span>
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  )
}
