"use client";

import { useEffect } from "react";
import { X, ExternalLink, Sparkles } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

interface CoffeeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CoffeeModal({ isOpen, onClose }: CoffeeModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const donateLink = "https://buymeacoffee.com/0xejebduoo";

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-md p-4 animate-in fade-in duration-300"
    >
      <div 
        className="relative w-full max-w-sm rounded-[2.5rem] bg-white dark:bg-slate-900 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-white/50 dark:border-slate-700"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-rose-500 via-fuchsia-500 to-amber-500" />
        
        <button
          onClick={onClose}
          className="absolute right-5 top-6 p-2 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-100 dark:hover:text-white dark:hover:bg-slate-800 transition-colors"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="p-8 pb-10 flex flex-col items-center">
          <div className="w-16 h-16 bg-gradient-to-br from-rose-100 to-fuchsia-100 text-fuchsia-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner rotate-3">
            <Sparkles size={32} />
          </div>
          
          <h2 className="text-3xl font-black text-center text-slate-900 dark:text-white mb-2 tracking-tight">
            Support Creator
          </h2>
          <p className="text-slate-500 text-center text-sm mb-8 px-2 font-medium">
            Love these colorful emojis? Support the project with a coffee! ☕
          </p>

          <div className="bg-white p-4 rounded-3xl shadow-xl border-4 border-fuchsia-100 mb-8 max-w-xs transition-transform hover:scale-105 hover:-rotate-2 duration-300">
            <QRCodeSVG
              value={donateLink}
              size={200}
              bgColor={"#ffffff"}
              fgColor={"#d946ef"}
              level={"H"}
              includeMargin={false}
            />
          </div>

          <a
            href={donateLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 px-6 bg-gradient-to-r from-fuchsia-500 to-rose-500 hover:from-fuchsia-400 hover:to-rose-400 text-white font-bold text-lg rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 group shadow-lg shadow-fuchsia-500/25"
          >
            <span>Buy me a Coffee</span>
            <ExternalLink size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </div>
    </div>
  );
}
