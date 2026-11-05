"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Play } from "lucide-react";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [step, setStep] = useState<number>(1);
  const [isDismissing, setIsDismissing] = useState<boolean>(false);

  // Auto progression
  useEffect(() => {
    const t2 = setTimeout(() => setStep(2), 1400); // "Alfaaz" reveals
    const t3 = setTimeout(() => {
      // Auto-trigger dismissal
      triggerExit();
    }, 4500);

    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const triggerExit = () => {
    // 1. Synchronously trigger audio in user activation context
    if (typeof window !== "undefined" && window.alfazPlay) {
      window.alfazPlay();
    }

    // 2. Smooth fade out
    if (!isDismissing) {
      setIsDismissing(true);
      setTimeout(() => {
        onComplete();
      }, 1000);
    }
  };

  const handleUserClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    triggerExit();
  };

  return (
    <AnimatePresence>
      {!isDismissing && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleUserClick}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#020205] text-white cursor-pointer overflow-hidden select-none"
        >
          {/* Subtle Ambient Glowing Mesh behind preloader */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <motion.div
              animate={{
                scale: [1, 1.25, 1],
                opacity: [0.25, 0.5, 0.25],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-[#FF2E93]/35 via-[#A855F7]/25 to-[#FBBF24]/20 blur-[120px]"
            />
          </div>

          {/* Floating Subtle Stardust */}
          <div className="absolute inset-0 pointer-events-none opacity-40">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [-10, 10, -10],
                  opacity: [0.2, 0.7, 0.2],
                }}
                transition={{
                  duration: 2.5 + (i % 4),
                  repeat: Infinity,
                  delay: (i * 0.3) % 2,
                }}
                style={{
                  top: `${(i * 21) % 90}%`,
                  left: `${(i * 29) % 92}%`,
                }}
                className="absolute text-xs text-[#FF2E93]"
              >
                ✦
              </motion.div>
            ))}
          </div>

          {/* Main Typography Container */}
          <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg">
            
            {/* Step 1: "This is for you..." */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="mb-4 flex items-center gap-2"
            >
              <Heart className="w-4 h-4 text-[#FF2E93] fill-[#FF2E93] animate-pulse" />
              <span className="text-xl sm:text-2xl font-caveat text-white/80 tracking-wide">
                This is for you...
              </span>
            </motion.div>

            {/* Step 2: "ALFAAZ" */}
            <AnimatePresence>
              {step >= 2 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, filter: "blur(6px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  <h1 className="text-6xl sm:text-8xl md:text-9xl font-montserrat font-black tracking-tight leading-none bg-gradient-to-r from-white via-[#FF2E93] to-[#FBBF24] bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(255,46,147,0.5)]">
                    ALFAAZ
                  </h1>
                  <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.4em] text-[#FBBF24]/90 mt-3">
                    An Intimate Lyric Journey
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tap To Enter Button */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : 15 }}
              transition={{ duration: 0.8 }}
              className="mt-10"
            >
              <button
                onClick={handleUserClick}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#FF2E93] via-[#FF5DAA] to-[#FBBF24] text-white font-montserrat font-bold text-xs sm:text-sm tracking-wider uppercase shadow-2xl shadow-pink-500/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 animate-pulse"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Enter & Start Music</span>
              </button>
            </motion.div>

            <p className="text-[11px] font-mono text-white/40 mt-4 tracking-wider">
              Tap anywhere to begin
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
