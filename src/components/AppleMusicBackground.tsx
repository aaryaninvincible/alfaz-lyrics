"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";

interface AppleMusicBackgroundProps {
  vibe: "romantic" | "sufi" | "climax" | "acoustic" | "poetry";
  isPlaying: boolean;
}

const VIBE_COLORS = {
  acoustic: {
    blob1: "rgba(255, 46, 147, 0.22)",
    blob2: "rgba(99, 102, 241, 0.18)",
    blob3: "rgba(251, 191, 36, 0.15)",
  },
  poetry: {
    blob1: "rgba(217, 70, 239, 0.25)",
    blob2: "rgba(255, 46, 147, 0.22)",
    blob3: "rgba(139, 92, 246, 0.16)",
  },
  romantic: {
    blob1: "rgba(255, 46, 147, 0.30)",
    blob2: "rgba(244, 63, 94, 0.24)",
    blob3: "rgba(251, 191, 36, 0.18)",
  },
  sufi: {
    blob1: "rgba(168, 85, 247, 0.25)",
    blob2: "rgba(79, 70, 229, 0.24)",
    blob3: "rgba(251, 191, 36, 0.20)",
  },
  climax: {
    blob1: "rgba(255, 0, 128, 0.35)",
    blob2: "rgba(251, 191, 36, 0.26)",
    blob3: "rgba(217, 70, 239, 0.24)",
  },
};

export default function AppleMusicBackground({ vibe, isPlaying }: AppleMusicBackgroundProps) {
  const colors = VIBE_COLORS[vibe] || VIBE_COLORS.romantic;

  return (
    <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none bg-[#030306]">
      {/* Hardware-accelerated fluid animated mesh gradients */}
      <div className="absolute inset-0 transform-gpu will-change-transform">
        {/* Blob 1 - Top Right Pink */}
        <div
          style={{ background: colors.blob1 }}
          className="absolute -top-[10%] -right-[5%] w-[480px] sm:w-[680px] h-[480px] sm:h-[680px] rounded-full blur-[70px] sm:blur-[100px] transition-colors duration-1000 animate-pulse"
        />

        {/* Blob 2 - Bottom Left Violet / Indigo */}
        <div
          style={{ background: colors.blob2 }}
          className="absolute -bottom-[15%] -left-[5%] w-[520px] sm:w-[720px] h-[520px] sm:h-[720px] rounded-full blur-[80px] sm:blur-[110px] transition-colors duration-1000"
        />

        {/* Blob 3 - Center Radiant Golden Amber */}
        <div
          style={{ background: colors.blob3 }}
          className="absolute top-[25%] left-[20%] w-[400px] sm:w-[580px] h-[400px] sm:h-[580px] rounded-full blur-[80px] sm:blur-[110px] transition-colors duration-1000"
        />
      </div>

      {/* Floating Stardust Particles (optimized for 60fps) */}
      <div className="absolute inset-0 opacity-25">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            style={{
              top: `${(i * 23) % 90}%`,
              left: `${(i * 31) % 92}%`,
              animationDuration: `${4 + (i % 3) * 2}s`,
            }}
            className={`absolute rounded-full animate-bounce ${
              i % 2 === 0
                ? "w-1.5 h-1.5 bg-[#FF2E93] shadow-[0_0_8px_#FF2E93]"
                : "w-1.5 h-1.5 bg-[#FBBF24] shadow-[0_0_8px_#FBBF24]"
            }`}
          />
        ))}
      </div>

      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(3,3,6,0.9)_100%)]" />
    </div>
  );
}
