"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AppleMusicBackground from "@/components/AppleMusicBackground";
import TypographicLyrics from "@/components/TypographicLyrics";
import SpotifyPlayerBar from "@/components/SpotifyPlayerBar";
import AppHeader from "@/components/AppHeader";
import YouTubeSyncEngine from "@/components/YouTubeSyncEngine";
import Preloader from "@/components/Preloader";
import PortfolioModal from "@/components/PortfolioModal";
import EndingOutro from "@/components/EndingOutro";
import { DEFAULT_SONG, SONGS_STORAGE_KEY, ACTIVE_SONG_KEY } from "@/data/songs";
import { SongData } from "@/types";

export default function LyricalExperienceApp() {
  const [currentSong, setCurrentSong] = useState<SongData>(DEFAULT_SONG);
  const [isPreloaderActive, setIsPreloaderActive] = useState<boolean>(true);
  const [isOutroVisible, setIsOutroVisible] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(DEFAULT_SONG.duration);
  const [seekTime, setSeekTime] = useState<number | null>(null);
  const [volume, setVolume] = useState<number>(90);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showVideo, setShowVideo] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isFavorited, setIsFavorited] = useState<boolean>(true);
  const [isPortfolioOpen, setIsPortfolioOpen] = useState<boolean>(false);

  const hasTriggeredOutroRef = useRef<boolean>(false);

  // Load active song from storage or query parameter
  useEffect(() => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const songParam = urlParams.get("song");

      const storedSongs = localStorage.getItem(SONGS_STORAGE_KEY);
      let songsList: SongData[] = [DEFAULT_SONG];

      if (storedSongs) {
        const parsed = JSON.parse(storedSongs);
        if (Array.isArray(parsed) && parsed.length > 0) {
          songsList = parsed;
        }
      }

      const activeId = songParam || localStorage.getItem(ACTIVE_SONG_KEY) || "alfaz";
      const matched = songsList.find((s) => s.id === activeId);

      if (matched) {
        setCurrentSong(matched);
        setDuration(matched.duration);
      }
    } catch (e) {
      console.warn("Song loader error:", e);
    }
  }, []);

  // Active lyric detection
  const activeLyric = useMemo(() => {
    return (
      currentSong.lyrics.find(
        (l) => currentTime >= l.startTime && currentTime < l.endTime
      ) || currentSong.lyrics[0]
    );
  }, [currentTime, currentSong.lyrics]);

  const currentVibe = activeLyric?.vibe || "romantic";

  // Check for song ending to trigger the outro animation
  useEffect(() => {
    if (duration > 0 && currentTime >= duration - 2.5 && !hasTriggeredOutroRef.current) {
      hasTriggeredOutroRef.current = true;
      setIsOutroVisible(true);
    }
  }, [currentTime, duration]);

  const handlePreloaderComplete = () => {
    setIsPreloaderActive(false);
    setIsPlaying(true);
    if (typeof window !== "undefined" && window.alfazPlay) {
      window.alfazPlay();
    }
  };

  const handleSeek = (time: number) => {
    setSeekTime(time);
    setCurrentTime(time);
    setIsPlaying(true);
    if (time < duration - 10) {
      hasTriggeredOutroRef.current = false;
    }
  };

  const handleReplay = () => {
    hasTriggeredOutroRef.current = false;
    setIsOutroVisible(false);
    handleSeek(0);
  };

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        setIsFullscreen(false);
      }
    }
  };

  return (
    <main className="relative min-h-screen bg-[#030306] text-white selection:bg-[#FF2E93] selection:text-white overflow-hidden flex flex-col justify-between">
      {/* Starting Preloader: "This is for you... Alfaaz" */}
      {isPreloaderActive && (
        <Preloader onComplete={handlePreloaderComplete} />
      )}

      {/* Ending Romantic Outro: "I love you so much... and I miss you" */}
      <EndingOutro
        isVisible={isOutroVisible}
        onReplay={handleReplay}
        onClose={() => setIsOutroVisible(false)}
      />

      {/* Dynamic Fluid Background */}
      <AppleMusicBackground vibe={currentVibe} isPlaying={isPlaying} />

      {/* Top Header with Aryan Portfolio Badge (Clean, No Admin Links) */}
      <AppHeader
        onOpenPortfolio={() => setIsPortfolioOpen(true)}
        isPlaying={isPlaying}
      />

      {/* Center Typographic Lyrics Section */}
      <section className="flex-1 flex flex-col justify-center items-center w-full max-w-4xl mx-auto px-2 sm:px-4 pt-14 sm:pt-16 pb-20 sm:pb-24">
        <TypographicLyrics
          lyrics={currentSong.lyrics}
          currentTime={currentTime}
          onSeek={handleSeek}
          isPlaying={isPlaying}
        />
      </section>

      {/* YouTube Synchronizer & PiP Engine */}
      <YouTubeSyncEngine
        videoId={currentSong.youtubeId}
        isPlaying={isPlaying}
        onPlayStateChange={setIsPlaying}
        onTimeUpdate={setCurrentTime}
        onDurationReady={(dur) => {
          if (dur > 0) setDuration(dur);
        }}
        seekTime={seekTime}
        onSeekHandled={() => setSeekTime(null)}
        volume={volume}
        isMuted={isMuted}
        showVideo={showVideo}
        onCloseVideo={() => setShowVideo(false)}
        onAutoPlayStarted={() => setIsPlaying(true)}
      />

      {/* Spotify Bottom Player Dock */}
      <SpotifyPlayerBar
        isPlaying={isPlaying}
        onTogglePlay={() => setIsPlaying(!isPlaying)}
        currentTime={currentTime}
        duration={duration}
        onSeek={handleSeek}
        volume={volume}
        onVolumeChange={setVolume}
        isMuted={isMuted}
        onToggleMute={() => setIsMuted(!isMuted)}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        showVideo={showVideo}
        onToggleShowVideo={() => setShowVideo(!showVideo)}
        isFavorited={isFavorited}
        onToggleFavorite={() => setIsFavorited(!isFavorited)}
        onOpenPortfolio={() => setIsPortfolioOpen(true)}
      />

      {/* Aryan's Portfolio Glass Modal */}
      <PortfolioModal
        isOpen={isPortfolioOpen}
        onClose={() => setIsPortfolioOpen(false)}
      />
    </main>
  );
}
