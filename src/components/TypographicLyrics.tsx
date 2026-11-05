"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { LyricItem } from "@/types";
import { Sparkles } from "lucide-react";

interface TypographicLyricsProps {
  lyrics: LyricItem[];
  currentTime: number;
  onSeek: (time: number) => void;
  isPlaying: boolean;
}

export default function TypographicLyrics({
  lyrics,
  currentTime,
  onSeek,
  isPlaying,
}: TypographicLyricsProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeLineRef = useRef<HTMLDivElement | null>(null);
  const [userIsScrolling, setUserIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Find active line index
  const safeIndex = useMemo(() => {
    const idx = lyrics.findIndex(
      (line) => currentTime >= line.startTime && currentTime < line.endTime
    );
    if (idx !== -1) return idx;
    const nextIdx = lyrics.findIndex((l) => l.startTime > currentTime);
    return Math.max(0, nextIdx !== -1 ? nextIdx - 1 : 0);
  }, [currentTime, lyrics]);

  // Smooth Auto-scroll behavior
  useEffect(() => {
    if (userIsScrolling || !activeLineRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const activeEl = activeLineRef.current;

    const containerHeight = container.clientHeight;
    const elTop = activeEl.offsetTop;
    const elHeight = activeEl.clientHeight;

    const targetScroll = elTop - containerHeight * 0.38 + elHeight / 2;

    container.scrollTo({
      top: Math.max(0, targetScroll),
      behavior: "smooth",
    });
  }, [safeIndex, userIsScrolling]);

  const handleUserWheel = () => {
    setUserIsScrolling(true);
    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    scrollTimeoutRef.current = setTimeout(() => {
      setUserIsScrolling(false);
    }, 2500);
  };

  return (
    <div className="relative w-full h-[66vh] sm:h-[70vh] md:h-[74vh] flex flex-col justify-center items-center overflow-hidden">
      {/* Scroll Viewport */}
      <div
        ref={containerRef}
        onWheel={handleUserWheel}
        onTouchMove={handleUserWheel}
        className="relative w-full h-full overflow-y-auto px-3 sm:px-6 md:px-10 py-32 sm:py-36 scroll-smooth focus:outline-none"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 85%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 85%, transparent 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6 md:space-y-7">
          {lyrics.map((item, idx) => {
            const isActive = idx === safeIndex;
            const isNear = Math.abs(idx - safeIndex) <= 2;

            return (
              <div
                key={item.id}
                ref={isActive ? activeLineRef : null}
                onClick={() => onSeek(item.startTime)}
                className={`group select-none rounded-2xl transition-all duration-300 p-3 sm:p-5 cursor-pointer ${
                  isActive
                    ? "bg-white/[0.06] backdrop-blur-xl border border-white/15 shadow-xl shadow-pink-500/10"
                    : "border border-transparent hover:bg-white/[0.02]"
                }`}
              >
                {/* Clean Flex Layout: Dedicated Side Indicator Bar + Text */}
                <div className="flex items-stretch gap-3 sm:gap-4 w-full">
                  
                  {/* Fixed Non-Overlapping Side Indicator Bar */}
                  <div
                    className={`w-1 sm:w-1.5 rounded-full transition-all duration-300 shrink-0 ${
                      isActive
                        ? "bg-gradient-to-b from-[#FF2E93] via-[#FBBF24] to-[#A855F7] shadow-[0_0_12px_#FF2E93] opacity-100"
                        : "opacity-0"
                    }`}
                  />

                  {/* Lyric Content */}
                  <div className="flex-1 min-w-0">
                    {/* Singer Tag */}
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`text-[10px] sm:text-xs font-mono uppercase tracking-wider transition-colors ${
                          isActive
                            ? "text-[#FBBF24] font-bold"
                            : "text-white/40 group-hover:text-white/60"
                        }`}
                      >
                        {item.singer}
                      </span>

                      {item.vibe === "climax" && (
                        <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold tracking-wider uppercase bg-[#FF2E93]/20 border border-[#FF2E93]/40 text-[#FF2E93]">
                          DROP
                        </span>
                      )}
                    </div>

                    {/* Responsive Bold Lyric Line */}
                    <h2
                      className={`font-montserrat font-bold tracking-tight transition-all duration-300 leading-snug sm:leading-snug ${
                        isActive
                          ? item.vibe === "climax"
                            ? "text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-white via-[#FF2E93] to-[#FBBF24] drop-shadow-[0_0_25px_rgba(255,46,147,0.5)]"
                            : "text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white drop-shadow-[0_2px_18px_rgba(255,255,255,0.25)]"
                          : "text-base sm:text-xl md:text-2xl text-white/35 group-hover:text-white/70"
                      }`}
                    >
                      {item.text.split(" ").map((word, wIdx) => {
                        const isHighlight =
                          item.highlightWord &&
                          word.toLowerCase().includes(item.highlightWord.toLowerCase());

                        return (
                          <span
                            key={wIdx}
                            className={`inline-block mr-1.5 sm:mr-2 transition-transform ${
                              isActive && isHighlight
                                ? "text-[#FBBF24] drop-shadow-[0_0_15px_#FBBF24]"
                                : ""
                            }`}
                          >
                            {word}
                          </span>
                        );
                      })}
                    </h2>

                    {/* Tagline / Romantic Diary Memo */}
                    {item.tagline && isActive && (
                      <div className="mt-2 flex items-center gap-1.5 text-xs sm:text-sm font-caveat text-[#FF5DAA]">
                        <Sparkles className="w-3.5 h-3.5 text-[#FBBF24] shrink-0" />
                        <span>"{item.tagline}"</span>
                      </div>
                    )}
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
