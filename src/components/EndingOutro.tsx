"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, RotateCcw, X, Sparkles } from "lucide-react";

interface EndingOutroProps {
  isVisible: boolean;
  onReplay: () => void;
  onClose: () => void;
}

export default function EndingOutro({ isVisible, onReplay, onClose }: EndingOutroProps) {
  const [step, setStep] = useState<number>(0);

  useEffect(() => {
    if (isVisible) {
      setStep(1); // "I love you so much..."
      const t = setTimeout(() => setStep(2), 2000); // "and I miss you..."
      return () => clearTimeout(t);
    } else {
      setStep(0);
    }
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#020205]/95 backdrop-blur-2xl text-white select-none overflow-hidden"
      >
        {/* Ambient Glowing Mesh Background */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.25, 0.5, 0.25],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#FF2E93]/35 via-[#A855F7]/30 to-[#FBBF24]/25 blur-[140px]"
          />
        </div>

        {/* Floating Glowing Stardust */}
        <div className="absolute inset-0 pointer-events-none opacity-40">
          {[...Array(14)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [-12, 12, -12],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3 + (i % 4),
                repeat: Infinity,
                delay: (i * 0.3) % 2,
              }}
              style={{
                top: `${(i * 19) % 92}%`,
                left: `${(i * 27) % 94}%`,
              }}
              className="absolute text-xs text-[#FF2E93]"
            >
              ✦
            </motion.div>
          ))}
        </div>

        {/* Content Container */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg">
          
          {/* Animated Glowing Heart */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-6 p-4 rounded-full bg-pink-500/10 border border-pink-500/30 text-[#FF2E93] shadow-[0_0_30px_rgba(255,46,147,0.4)]"
          >
            <Heart className="w-8 h-8 fill-[#FF2E93] animate-pulse" />
          </motion.div>

          {/* Line 1: "I love you so much" */}
          <AnimatePresence>
            {step >= 1 && (
              <motion.h2
                initial={{ opacity: 0, y: 15, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1.4, ease: "easeOut" }}
                className="text-3xl sm:text-5xl md:text-6xl font-caveat text-white drop-shadow-[0_0_25px_rgba(255,46,147,0.6)] leading-tight"
              >
                I love you so much...
              </motion.h2>
            )}
          </AnimatePresence>

          {/* Line 2: "and I miss you" */}
          <AnimatePresence>
            {step >= 2 && (
              <motion.div
                initial={{ opacity: 0, y: 15, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1.6, ease: "easeOut" }}
                className="mt-4"
              >
                <h3 className="text-2xl sm:text-4xl md:text-5xl font-caveat text-[#FBBF24] drop-shadow-[0_0_25px_rgba(251,191,36,0.5)]">
                  and I miss you.
                </h3>

                <p className="mt-6 text-xs sm:text-sm font-sans text-white/50 tracking-widest uppercase">
                  Forever and always, in every word & melody.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: step >= 2 ? 1 : 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-12 flex items-center gap-4"
          >
            <button
              onClick={onReplay}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FF2E93] to-[#FBBF24] text-white text-xs sm:text-sm font-montserrat font-bold shadow-lg shadow-pink-500/30 hover:scale-105 active:scale-95 transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Replay Song</span>
            </button>

            <button
              onClick={onClose}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white/70 hover:text-white text-xs sm:text-sm font-montserrat transition-all"
            >
              <X className="w-4 h-4" />
              <span>Close</span>
            </button>
          </motion.div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}

