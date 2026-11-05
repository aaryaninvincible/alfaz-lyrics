"use client";

import React from "react";
import { Disc, ExternalLink } from "lucide-react";
import { TRACK_INFO } from "@/data/lyrics";

interface AppHeaderProps {
  onOpenPortfolio: () => void;
  isPlaying: boolean;
}

export default function AppHeader({ onOpenPortfolio, isPlaying }: AppHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-4 py-2 sm:py-3 bg-gradient-to-b from-[#030306]/95 via-[#030306]/60 to-transparent backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left: Clean Title */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-tr from-[#FF2E93] to-[#FBBF24] flex items-center justify-center shadow-lg shadow-[#FF2E93]/30 shrink-0">
            <Disc className={`w-4 h-4 sm:w-5 sm:h-5 text-black ${isPlaying ? "animate-spin" : ""}`} />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="font-montserrat font-extrabold text-base sm:text-xl tracking-tight text-white">
                ALFAAZ
              </span>
              <span className="text-[9px] sm:text-[10px] px-1.5 py-0.2 rounded-full bg-[#FF2E93]/20 text-[#FF2E93] border border-[#FF2E93]/30 font-mono font-semibold">
                Acoustic
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] font-sans text-white/50 tracking-wide truncate">
              {TRACK_INFO.singers}
            </p>
          </div>
        </div>

        {/* Right: Built by Aryan Portfolio Badge */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            onClick={onOpenPortfolio}
            className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 hover:border-[#FF2E93]/60 text-[11px] sm:text-xs font-montserrat text-white transition-all shadow-md backdrop-blur-md group"
          >
            <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gradient-to-tr from-[#FF2E93] to-[#FBBF24] flex items-center justify-center text-[9px] sm:text-[10px] font-bold text-black">
              A
            </div>
            <span className="text-white/80 group-hover:text-white">
              Built by <strong className="text-[#FF2E93] font-semibold">Aryan</strong>
            </span>
            <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white/40 group-hover:text-[#FBBF24] transition-colors" />
          </button>
        </div>

      </div>
    </header>
  );
}
