"use client";

import { useState } from "react";
import { Search, Copy, Check } from "lucide-react";
import { Toaster, toast } from "sonner";
import { gitmojis } from "../lib/gitmojis";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [search, setSearch] = useState("");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const filteredEmojis = gitmojis.filter((g) => {
    const s = search.toLowerCase();
    return (
      g.name.toLowerCase().includes(s) ||
      g.description.toLowerCase().includes(s) ||
      g.code.toLowerCase().includes(s)
    );
  });

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    toast.success(`Copied ${code}!`, {
      style: { background: '#10b981', color: 'white', border: 'none' }
    });
    
    setTimeout(() => {
      setCopiedCode(null);
    }, 2000);
  };

  return (
    <div className="flex flex-col gap-14 animate-in fade-in duration-700">
      <Toaster position="top-center" />
      
      {/* Hero Section */}
      <section className="text-center pt-12 pb-6">
        <motion.h1 
          className="text-6xl sm:text-8xl font-black mb-6 bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 text-transparent bg-clip-text"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
        >
          ChromaCommit
        </motion.h1>
        <motion.p 
          className="text-xl sm:text-2xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Expressive & vibrant emojis for your daily commits.
        </motion.p>
      </section>

      {/* Search Bar */}
      <section className="w-full max-w-lg mx-auto relative z-10">
        <motion.div 
          className="relative group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-rose-400 group-focus-within:text-rose-600 transition-colors">
            <Search size={24} />
          </div>
          <input
            type="text"
            className="w-full pl-14 pr-5 py-5 rounded-3xl border-4 border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-xl focus:border-rose-400 focus:ring-0 text-slate-900 dark:text-white placeholder-slate-400 text-xl transition-all outline-none font-bold"
            placeholder="Search vibrant emojis..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </motion.div>
      </section>

      {/* Emoji Filter/Grid */}
      <section>
        <motion.div 
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-8"
          layout
        >
          <AnimatePresence>
            {filteredEmojis.map((g) => (
              <motion.div
                key={g.code}
                layout
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotate: 5, transition: { duration: 0.2 } }}
                transition={{ duration: 0.4, type: "spring" }}
                className="group flex flex-col items-center bg-white dark:bg-slate-900 rounded-[2rem] p-6 cursor-pointer border-2 border-transparent hover:border-fuchsia-500 shadow-lg hover:shadow-2xl hover:shadow-fuchsia-500/20 transition-all hover:-translate-y-2 relative overflow-hidden"
                onClick={() => handleCopy(g.code)}
              >
                <div 
                  className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                  style={{ background: `linear-gradient(135deg, ${g.color}, transparent)` }}
                />

                <span className="text-6xl mb-5 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300 z-10 drop-shadow-lg">
                  {g.emoji}
                </span>
                
                <span 
                  className="font-mono text-sm font-black mb-2 z-10 break-all text-center px-3 py-1 rounded-full text-white"
                  style={{ backgroundColor: g.color }}
                >
                  {g.code}
                </span>
                
                <span className="text-sm font-medium text-slate-500 text-center line-clamp-2 leading-tight z-10 px-2 mt-2">
                  {g.description}
                </span>
                
                {/* Copied Overlay */}
                <AnimatePresence>
                  {copiedCode === g.code && (
                    <motion.div 
                      className="absolute inset-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm z-20 flex flex-col items-center justify-center gap-3 text-emerald-500"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
                        <Check size={36} strokeWidth={3} />
                      </div>
                      <span className="font-black text-lg">Copied!</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredEmojis.length === 0 && (
          <div className="text-center py-24 text-slate-400">
            <span className="text-7xl block mb-6 animate-bounce">🎨</span>
            <p className="text-2xl font-bold text-slate-500">Oops! No vibrant emojis found for "{search}"</p>
            <button 
              onClick={() => setSearch("")}
              className="mt-6 text-rose-500 hover:text-rose-600 font-extrabold underline underline-offset-4 decoration-4"
            >
              Reset colors
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
