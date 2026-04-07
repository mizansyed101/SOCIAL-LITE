import Link from "next/link"

export default function Footer() {
  return (
    <footer className="w-full py-12 bg-transparent">
      <div className="flex flex-col md:flex-row justify-between items-center px-12 gap-6 max-w-7xl mx-auto border-t border-black/5 pt-12">
        <div className="flex items-center gap-2">
          <span className="font-serif italic text-2xl font-bold text-[#0F0F0F]">The Curator</span>
        </div>
        
        <div className="flex gap-8">
          <Link href="#philosophy" className="text-sm tracking-wide text-zinc-500 hover:text-primary transition-colors">Philosophy</Link>
          <Link href="#features" className="text-sm tracking-wide text-zinc-500 hover:text-primary transition-colors">Features</Link>
          <Link href="#pricing" className="text-sm tracking-wide text-zinc-500 hover:text-primary transition-colors">Pricing</Link>
          <Link href="#privacy" className="text-sm tracking-wide text-zinc-500 hover:text-primary transition-colors">Privacy</Link>
        </div>
        
        <p className="text-sm tracking-wide text-zinc-500 text-center md:text-right">
          © 2024 The Digital Curator. Crafted for Luminous Sophistication.
        </p>
      </div>
    </footer>
  )
}
