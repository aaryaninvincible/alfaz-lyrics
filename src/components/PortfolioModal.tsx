"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, ExternalLink, Mail, Github, Code, Sparkles, Check, Copy } from "lucide-react";

interface PortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PortfolioModal({ isOpen, onClose }: PortfolioModalProps) {
  const [copied, setCopied] = useState(false);
  const email = "aryanraikwar78@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-xl"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md rounded-3xl p-6 sm:p-8 bg-[#0C0C14]/90 backdrop-blur-2xl border border-white/15 shadow-2xl shadow-pink-500/20 z-10 overflow-hidden"
          >
            {/* Top ambient highlight */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF2E93] via-[#FBBF24] to-[#A855F7]" />

            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/50 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Avatar & Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#FF2E93] to-[#FBBF24] p-0.5 shadow-lg shadow-pink-500/30">
                <div className="w-full h-full rounded-[14px] bg-[#0A0A10] flex items-center justify-center text-xl font-montserrat font-black text-white">
                  A
                </div>
              </div>
              <div>
                <h3 className="text-xl font-montserrat font-bold text-white flex items-center gap-1.5">
                  Aryan
                  <Sparkles className="w-4 h-4 text-[#FBBF24]" />
                </h3>
                <p className="text-xs text-[#FF2E93] font-mono">
                  Frontend & Creative Developer
                </p>
              </div>
            </div>

            <p className="text-sm font-sans text-white/70 leading-relaxed mb-6">
              Crafted with deep love for modern typography, fluid glassmorphism, and cinematic musical storytelling.
            </p>

            {/* Quick Links & Contact */}
            <div className="space-y-2.5">
              <a
                href="https://github.com/aryan"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#FF2E93]/40 text-white transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-5 h-5 text-white/70 group-hover:text-white" />
                  <span className="text-sm font-medium font-montserrat">GitHub Profile</span>
                </div>
                <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-[#FF2E93] transition-colors" />
              </a>

              <button
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#FF2E93]/40 text-white transition-all group text-left"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-white/70 group-hover:text-white" />
                  <span className="text-sm font-medium font-montserrat truncate">{email}</span>
                </div>
                {copied ? (
                  <Check className="w-4 h-4 text-green-400 shrink-0" />
                ) : (
                  <Copy className="w-4 h-4 text-white/40 group-hover:text-[#FF2E93] shrink-0 transition-colors" />
                )}
              </button>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/40 font-mono">
              <span>ALFAAZ EXPERIENCE</span>
              <span className="text-[#FF2E93] flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 fill-current" /> by Aryan
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

