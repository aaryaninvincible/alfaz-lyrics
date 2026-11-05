"use client";

import React, { useEffect, useRef, useState } from "react";
import { Tv, X } from "lucide-react";

interface YouTubeSyncEngineProps {
  videoId: string;
  isPlaying: boolean;
  onPlayStateChange: (playing: boolean) => void;
  onTimeUpdate: (time: number) => void;
  onDurationReady: (duration: number) => void;
  seekTime: number | null;
  onSeekHandled: () => void;
  volume: number;
  isMuted: boolean;
  showVideo: boolean;
  onCloseVideo: () => void;
  onAutoPlayStarted: () => void;
}

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
    alfazPlay?: () => void;
    alfazUnmute?: () => void;
  }
}

export default function YouTubeSyncEngine({
  videoId,
  isPlaying,
  onPlayStateChange,
  onTimeUpdate,
  onDurationReady,
  seekTime,
  onSeekHandled,
  volume,
  isMuted,
  showVideo,
  onCloseVideo,
  onAutoPlayStarted,
}: YouTubeSyncEngineProps) {
  const playerRef = useRef<any>(null);
  const [playerReady, setPlayerReady] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Register global imperative play/unmute handlers for synchronous user gestures
  useEffect(() => {
    window.alfazPlay = () => {
      if (playerRef.current) {
        try {
          playerRef.current.unMute?.();
          playerRef.current.setVolume?.(volume || 90);
          playerRef.current.playVideo?.();
          onPlayStateChange(true);
        } catch (e) {}
      }
    };

    window.alfazUnmute = () => {
      if (playerRef.current) {
        try {
          playerRef.current.unMute?.();
          playerRef.current.setVolume?.(volume || 90);
        } catch (e) {}
      }
    };

    return () => {
      delete window.alfazPlay;
      delete window.alfazUnmute;
    };
  }, [volume, onPlayStateChange]);

  // Load YouTube IFrame API and initialize
  useEffect(() => {
    let scriptTag = document.getElementById("youtube-iframe-api");
    if (!scriptTag) {
      const script = document.createElement("script");
      script.id = "youtube-iframe-api";
      script.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(script);
    }

    const init = () => {
      if (!window.YT || !window.YT.Player || playerRef.current) return;

      try {
        playerRef.current = new window.YT.Player("yt-sync-iframe-box", {
          videoId,
          playerVars: {
            autoplay: 1,
            controls: 1,
            modestbranding: 1,
            rel: 0,
            playsinline: 1,
            enablejsapi: 1,
          },
          events: {
            onReady: (event: any) => {
              setPlayerReady(true);
              const dur = event.target.getDuration();
              if (dur && dur > 0) onDurationReady(dur);

              // 1. Attempt immediate unmuted autoplay
              try {
                event.target.unMute();
                event.target.setVolume(isMuted ? 0 : volume);
                const playPromise = event.target.playVideo();
                onPlayStateChange(true);
                onAutoPlayStarted();
              } catch (e) {
                // 2. If unmuted was blocked by browser policy, start muted autoplay immediately
                try {
                  event.target.mute();
                  event.target.playVideo();
                  onPlayStateChange(true);
                  onAutoPlayStarted();
                } catch (e2) {}
              }
            },
            onStateChange: (event: any) => {
              if (event.data === window.YT.PlayerState.PLAYING) {
                onPlayStateChange(true);
              } else if (
                event.data === window.YT.PlayerState.PAUSED ||
                event.data === window.YT.PlayerState.ENDED
              ) {
                onPlayStateChange(false);
              }
            },
            onError: (err: any) => {
              console.warn("YouTube player warning:", err);
            },
          },
        });
      } catch (err) {
        console.warn("YouTube init error:", err);
      }
    };

    if (window.YT && window.YT.Player) {
      init();
    } else {
      window.onYouTubeIframeAPIReady = () => init();
    }

    return () => {
      if (playerRef.current?.destroy) {
        try {
          playerRef.current.destroy();
        } catch (e) {}
        playerRef.current = null;
      }
    };
  }, [videoId]);

  // Polling playback time
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        if (playerRef.current?.getCurrentTime) {
          try {
            const time = playerRef.current.getCurrentTime();
            if (typeof time === "number") {
              onTimeUpdate(time);
            }
          } catch (e) {}
        }
      }, 100);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, onTimeUpdate]);

  // Handle Seek
  useEffect(() => {
    if (seekTime !== null && playerRef.current?.seekTo) {
      playerRef.current.seekTo(seekTime, true);
      onSeekHandled();
    }
  }, [seekTime, onSeekHandled]);

  // Handle Play/Pause
  useEffect(() => {
    if (!playerReady || !playerRef.current) return;
    try {
      if (isPlaying) {
        playerRef.current.playVideo?.();
      } else {
        playerRef.current.pauseVideo?.();
      }
    } catch (e) {}
  }, [isPlaying, playerReady]);

  // Handle Volume / Mute
  useEffect(() => {
    if (!playerRef.current) return;
    try {
      if (isMuted) {
        playerRef.current.mute?.();
      } else {
        playerRef.current.unMute?.();
        playerRef.current.setVolume?.(volume);
      }
    } catch (e) {}
  }, [volume, isMuted]);

  // Listen for first document click to unmute if browser muted it
  useEffect(() => {
    const handleFirstGesture = () => {
      if (playerRef.current) {
        try {
          playerRef.current.unMute?.();
          playerRef.current.setVolume?.(volume);
          if (isPlaying) {
            playerRef.current.playVideo?.();
          }
        } catch (e) {}
      }
    };

    window.addEventListener("click", handleFirstGesture, { once: true });
    window.addEventListener("touchstart", handleFirstGesture, { once: true });

    return () => {
      window.removeEventListener("click", handleFirstGesture);
      window.removeEventListener("touchstart", handleFirstGesture);
    };
  }, [volume, isPlaying]);

  return (
    <>
      {/* 
        CRITICAL FIX FOR YOUTUBE AUTOPLAY:
        The player div MUST ALWAYS have legitimate dimensions (320px x 180px).
        When showVideo is false, we position it off-screen (-left-[9999px]).
        Never use scale-0 or 1px x 1px, which causes YouTube to suspend autoplay!
      */}
      <div
        className={`fixed transition-all duration-300 ${
          showVideo
            ? "bottom-24 right-4 sm:right-8 w-72 sm:w-96 rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-black/95 z-40 opacity-100"
            : "-left-[9999px] top-0 w-[320px] h-[180px] opacity-0 pointer-events-none"
        }`}
      >
        {showVideo && (
          <div className="flex items-center justify-between px-3 py-2 bg-[#0A0A12] border-b border-white/10">
            <span className="text-xs font-montserrat text-white/80 font-semibold">
              YouTube Visualizer Sync
            </span>
            <button
              onClick={onCloseVideo}
              className="p-1 hover:text-[#FF2E93] text-white/50 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="w-full aspect-video min-w-[280px] min-h-[160px] bg-black">
          <div id="yt-sync-iframe-box" className="w-full h-full" />
        </div>
      </div>
    </>
  );
}
