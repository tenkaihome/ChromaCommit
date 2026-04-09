"use client";

import { useState } from "react";
import { Palette, Coffee, Github } from "lucide-react";
import CoffeeModal from "./CoffeeModal";

export default function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
        <div className="absolute inset-0 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-b border-white/40 dark:border-white/10" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FF3366] to-[#FF9933] flex items-center justify-center text-white shadow-lg shadow-rose-500/30 group-hover:rotate-12 transition-transform">
              <Palette size={22} className="group-hover:scale-110 transition-transform" />
            </div>
            <span className="font-black text-xl tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-amber-500 dark:from-rose-400 dark:to-amber-400">
              ChromaCommit
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors p-2"
              aria-label="GitHub Repository"
            >
              <Github size={20} />
            </a>
            
            <button
              onClick={() => setIsModalOpen(true)}
              className="group relative flex items-center gap-2 px-5 py-2.5 rounded-full overflow-hidden shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all active:scale-95"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF3366] via-[#FFD700] to-[#FF3366] bg-[length:200%_auto] animate-gradient opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex items-center gap-2 font-bold text-white drop-shadow-sm">
                <Coffee size={18} className="group-hover:rotate-12 transition-transform" />
                <span>Buy me a coffee</span>
              </div>
            </button>
          </div>
        </div>
      </header>

      <CoffeeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
