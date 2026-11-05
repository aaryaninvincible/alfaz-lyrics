"use client";

import React, { useRef } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Heart,
  Tv,
} from "lucide-react";
import { TRACK_INFO } from "@/data/lyrics";

interface SpotifyPlayerBarProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  volume: number;
  onVolumeChange: (vol: number) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  showVideo: boolean;
  onToggleShowVideo: () => void;
  isFavorited: boolean;
  onToggleFavorite: () => void;
  onOpenPortfolio: () => void;
}

export default function SpotifyPlayerBar({
  isPlaying,
  onTogglePlay,
  currentTime,
  duration,
  onSeek,
  volume,
  onVolumeChange,
  isMuted,
  onToggleMute,
  isFullscreen,
  onToggleFullscreen,
  showVideo,
  onToggleShowVideo,
  isFavorited,
  onToggleFavorite,
  onOpenPortfolio,
}: SpotifyPlayerBarProps) {
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return "0:00";
    const mins = Math.floor(secs / 60);
    const remaining = Math.floor(secs % 60);
    return `${mins}:${remaining < 10 ? "0" : ""}${remaining}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleSeekClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current || duration <= 0) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    onSeek(ratio * duration);
  };

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 bg-[#08080E]/85 backdrop-blur-3xl border-t border-white/10 px-3 py-2 sm:px-6 sm:py-3 shadow-[0_-10px_35px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 sm:gap-3 md:gap-6">
        
        {/* Mobile & Desktop Row 1: Track Metadata + Mobile Play Controls */}
        <div className="flex items-center justify-between w-full md:w-1/4 gap-2">
          {/* Metadata */}
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <div className="relative shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden border border-white/15 shadow-md shadow-pink-500/10">
              <img
                src={TRACK_INFO.albumArt}
                alt="Alfaaz Album Cover"
                className={`w-full h-full object-cover transition-transform duration-700 ${
                  isPlaying ? "scale-105" : "scale-100"
                }`}
              />
              {isPlaying && (
                <div className="absolute inset-0 bg-[#FF2E93]/20 animate-pulse pointer-events-none" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h4 className="text-xs sm:text-sm font-montserrat font-bold text-white truncate flex items-center gap-1.5">
                <span>{TRACK_INFO.title}</span>
                <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-[#FF2E93]/20 text-[#FF2E93] border border-[#FF2E93]/30 font-mono">
                  Acoustic
                </span>
              </h4>
              <p className="text-[11px] text-white/50 truncate font-sans">
                {TRACK_INFO.singers}
              </p>
            </div>

            <button
              onClick={onToggleFavorite}
              title="Save to Favorites"
              className="p-1 text-white/40 hover:text-[#FF2E93] transition-colors shrink-0"
            >
              <Heart
                className={`w-4 h-4 ${
                  isFavorited ? "fill-[#FF2E93] text-[#FF2E93]" : ""
                }`}
              />
            </button>
          </div>

          {/* Quick Play/Pause for Mobile Only */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <button
              onClick={() => onSeek(Math.max(0, currentTime - 10))}
              className="text-white/60 p-1"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              onClick={onTogglePlay}
              className="p-2 rounded-full bg-gradient-to-tr from-[#FF2E93] to-[#FBBF24] text-white shadow-md shadow-[#FF2E93]/35"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current translate-x-0.5" />
              )}
            </button>
            <button
              onClick={() => onSeek(Math.min(duration, currentTime + 10))}
              className="text-white/60 p-1"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Center: Desktop Playback Controls & Scrubber */}
        <div className="flex flex-col items-center gap-1 w-full md:max-w-xl flex-1">
          {/* Desktop Button Row */}
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => onSeek(Math.max(0, currentTime - 10))}
              title="Rewind 10s"
              className="text-white/60 hover:text-white transition-colors"
            >
              <SkipBack className="w-5 h-5" />
            </button>

            <button
              onClick={onTogglePlay}
              className="p-3 rounded-full bg-gradient-to-tr from-[#FF2E93] to-[#FBBF24] text-white shadow-xl shadow-[#FF2E93]/35 hover:scale-105 active:scale-95 transition-all"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current translate-x-0.5" />
              )}
            </button>

            <button
              onClick={() => onSeek(Math.min(duration, currentTime + 10))}
              title="Forward 10s"
              className="text-white/60 hover:text-white transition-colors"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>

          {/* Scrubber (Shared across Mobile & Desktop) */}
          <div className="w-full flex items-center gap-2">
            <span className="text-[10px] sm:text-[11px] font-mono text-white/40 w-8 text-right shrink-0">
              {formatTime(currentTime)}
            </span>

            <div
              ref={progressBarRef}
              onClick={handleSeekClick}
              className="group relative flex-1 h-1.5 hover:h-2 rounded-full bg-white/10 cursor-pointer transition-all overflow-hidden"
            >
              <div
                className="h-full bg-gradient-to-r from-[#FF2E93] via-[#FF5DAA] to-[#FBBF24] rounded-full relative transition-all duration-75"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white rounded-full shadow-md scale-0 group-hover:scale-100 transition-transform" />
              </div>
            </div>

            <span className="text-[10px] sm:text-[11px] font-mono text-white/40 w-8 shrink-0">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Right: Portfolio Link & Auxiliary Controls */}
        <div className="hidden sm:flex items-center justify-end gap-3 w-full md:w-1/4">
          <button
            onClick={onOpenPortfolio}
            className="text-[11px] font-mono text-white/50 hover:text-white transition-colors flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/10"
          >
            <span>by Aryan</span>
          </button>

          <button
            onClick={onToggleShowVideo}
            title={showVideo ? "Hide Video Window" : "Show Video Window"}
            className={`p-2 rounded-lg transition-colors ${
              showVideo ? "text-[#FF2E93] bg-[#FF2E93]/15" : "text-white/40 hover:text-white"
            }`}
          >
            <Tv className="w-4 h-4" />
          </button>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={onToggleMute}
              className="text-white/40 hover:text-white transition-colors"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4 text-red-400" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="100"
              value={isMuted ? 0 : volume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              className="w-14 lg:w-16 h-1 accent-[#FF2E93] bg-white/20 rounded-lg cursor-pointer"
            />
          </div>

          <button
            onClick={onToggleFullscreen}
            title="Toggle Fullscreen"
            className="p-2 text-white/40 hover:text-white transition-colors"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        </div>

      </div>
    </footer>
  );
}
