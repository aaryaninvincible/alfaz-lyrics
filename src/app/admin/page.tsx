"use client";

import React, { useState, useEffect } from "react";
import { SongData, LyricItem } from "@/types";
import { DEFAULT_SONG, SONGS_STORAGE_KEY, ACTIVE_SONG_KEY } from "@/data/songs";
import {
  Music,
  Plus,
  Trash2,
  Edit3,
  Play,
  Save,
  Clock,
  Sparkles,
  ArrowLeft,
  Check,
  Upload,
  Download,
  ExternalLink,
} from "lucide-react";

export default function AdminSongsPanel() {
  const [songs, setSongs] = useState<SongData[]>([DEFAULT_SONG]);
  const [activeSongId, setActiveSongId] = useState<string>("alfaz");
  const [editingSongId, setEditingSongId] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("Acoustic Version");
  const [singers, setSingers] = useState("");
  const [youtubeId, setYoutubeId] = useState("");
  const [duration, setDuration] = useState<number>(200);
  const [albumArt, setAlbumArt] = useState("");
  const [rawLyricsText, setRawLyricsText] = useState("");
  const [lyricsList, setLyricsList] = useState<LyricItem[]>([]);

  // Load songs on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(SONGS_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Merge with default song if missing
          const hasAlfaz = parsed.some((s: SongData) => s.id === "alfaz");
          const merged = hasAlfaz ? parsed : [DEFAULT_SONG, ...parsed];
          setSongs(merged);
        }
      }

      const storedActive = localStorage.getItem(ACTIVE_SONG_KEY);
      if (storedActive) setActiveSongId(storedActive);
    } catch (e) {
      console.warn("Storage load error:", e);
    }
  }, []);

  const showNotice = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // Helper to extract clean YouTube ID from URL or bare ID
  const extractYoutubeId = (input: string) => {
    const cleaned = input.trim();
    if (cleaned.includes("youtu.be/")) {
      return cleaned.split("youtu.be/")[1].split("?")[0];
    }
    if (cleaned.includes("youtube.com/watch")) {
      const match = cleaned.match(/[?&]v=([^&]+)/);
      if (match) return match[1];
    }
    return cleaned;
  };

  // Convert raw timestamped text [mm:ss] Text into LyricItems
  const parseRawLyrics = (text: string): LyricItem[] => {
    const lines = text.split("\n").filter((l) => l.trim().length > 0);
    const parsed: LyricItem[] = [];

    lines.forEach((line, index) => {
      // Format: [00:15.5] Lyrics text here
      const match = line.match(/\[(\d{1,2}):(\d{1,2}(?:\.\d+)?)\]\s*(.*)/);
      if (match) {
        const mins = parseFloat(match[1]);
        const secs = parseFloat(match[2]);
        const startTime = mins * 60 + secs;
        const textContent = match[3].trim();
        parsed.push({
          id: index + 1,
          startTime: parseFloat(startTime.toFixed(2)),
          endTime: parseFloat((startTime + 5).toFixed(2)),
          text: textContent,
          vibe: "romantic",
          singer: "Singer",
        });
      } else {
        // Plain line with estimated step
        const estStart = index * 4.5;
        parsed.push({
          id: index + 1,
          startTime: estStart,
          endTime: estStart + 4.5,
          text: line.trim(),
          vibe: "romantic",
          singer: "Singer",
        });
      }
    });

    // Fix endTimes to match next line's startTime
    for (let i = 0; i < parsed.length - 1; i++) {
      parsed[i].endTime = parsed[i + 1].startTime;
    }

    return parsed;
  };

  const handleCreateOrUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      showNotice("Please enter a Song Title");
      return;
    }

    const cleanYt = extractYoutubeId(youtubeId) || "f_dtmr-cgwk";
    const cleanArt =
      albumArt.trim() ||
      "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=800&auto=format&fit=crop";

    let finalLyrics = lyricsList;
    if (rawLyricsText.trim()) {
      finalLyrics = parseRawLyrics(rawLyricsText);
    }

    if (finalLyrics.length === 0) {
      finalLyrics = [
        {
          id: 1,
          startTime: 0,
          endTime: 10,
          text: `${title} - Starting Verse`,
          vibe: "romantic",
          singer: singers || "Artist",
        },
      ];
    }

    const songId =
      editingSongId ||
      title.toLowerCase().replace(/[^a-z0-9]/g, "-") + "-" + Date.now().toString().slice(-4);

    const newSong: SongData = {
      id: songId,
      title: title.trim(),
      subtitle: subtitle.trim() || "Acoustic",
      singers: singers.trim() || "Artist",
      duration: Number(duration) || 210,
      youtubeId: cleanYt,
      albumArt: cleanArt,
      lyrics: finalLyrics,
    };

    let updatedList: SongData[];
    if (editingSongId) {
      updatedList = songs.map((s) => (s.id === editingSongId ? newSong : s));
      showNotice(`Updated "${title}" successfully!`);
    } else {
      updatedList = [...songs, newSong];
      showNotice(`Added "${title}" to your songs library!`);
    }

    setSongs(updatedList);
    localStorage.setItem(SONGS_STORAGE_KEY, JSON.stringify(updatedList));
    localStorage.setItem(ACTIVE_SONG_KEY, songId);
    setActiveSongId(songId);

    // Reset Form
    resetForm();
  };

  const resetForm = () => {
    setEditingSongId(null);
    setTitle("");
    setSubtitle("Acoustic Version");
    setSingers("");
    setYoutubeId("");
    setDuration(210);
    setAlbumArt("");
    setRawLyricsText("");
    setLyricsList([]);
  };

  const handleEdit = (song: SongData) => {
    setEditingSongId(song.id);
    setTitle(song.title);
    setSubtitle(song.subtitle);
    setSingers(song.singers);
    setYoutubeId(song.youtubeId);
    setDuration(song.duration);
    setAlbumArt(song.albumArt);
    setLyricsList(song.lyrics);

    // Build raw text representation
    const textLines = song.lyrics
      .map((l) => {
        const m = Math.floor(l.startTime / 60);
        const s = (l.startTime % 60).toFixed(1).padStart(4, "0");
        return `[${m < 10 ? "0" : ""}${m}:${s}] ${l.text}`;
      })
      .join("\n");
    setRawLyricsText(textLines);

    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  const handleDelete = (id: string) => {
    if (id === "alfaz") {
      showNotice("Default song 'Alfaaz' cannot be deleted.");
      return;
    }
    const filtered = songs.filter((s) => s.id !== id);
    setSongs(filtered);
    localStorage.setItem(SONGS_STORAGE_KEY, JSON.stringify(filtered));
    if (activeSongId === id) {
      setActiveSongId("alfaz");
      localStorage.setItem(ACTIVE_SONG_KEY, "alfaz");
    }
    showNotice("Song removed from library.");
  };

  const handleSetActive = (id: string) => {
    setActiveSongId(id);
    localStorage.setItem(ACTIVE_SONG_KEY, id);
    showNotice(`Active song set to "${songs.find((s) => s.id === id)?.title}"`);
  };

  return (
    <div className="min-h-screen bg-[#030306] text-white p-4 sm:p-8 font-sans selection:bg-[#FF2E93]">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-2xl">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-tr from-[#FF2E93] to-[#FBBF24] text-black">
              <Music className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-montserrat font-black tracking-tight text-white">
                Secret Song & Lyrics Studio
              </h1>
              <p className="text-xs text-white/50 font-mono">
                Add, synchronize & manage songs for the immersive player
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#FF2E93] to-[#FBBF24] text-black font-montserrat font-bold text-xs hover:scale-105 active:scale-95 transition-all shadow-lg shadow-pink-500/20"
            >
              <span>Preview Home Experience</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Floating Notification */}
        {notification && (
          <div className="p-3 px-5 rounded-full bg-gradient-to-r from-[#FF2E93]/90 to-[#FBBF24]/90 text-white font-montserrat font-bold text-xs text-center shadow-xl shadow-pink-500/30 animate-pulse">
            {notification}
          </div>
        )}

        {/* Existing Songs Grid */}
        <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-2xl">
          <h2 className="text-lg font-montserrat font-bold mb-4 flex items-center justify-between">
            <span>Your Songs Library ({songs.length})</span>
            <span className="text-xs text-white/40 font-mono">Active song plays on Home</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {songs.map((song) => {
              const isActive = song.id === activeSongId;
              return (
                <div
                  key={song.id}
                  className={`p-4 rounded-2xl border transition-all flex items-center gap-3.5 ${
                    isActive
                      ? "bg-white/[0.08] border-[#FF2E93]/60 shadow-lg shadow-pink-500/10"
                      : "bg-white/[0.02] border-white/10 hover:border-white/20"
                  }`}
                >
                  <img
                    src={song.albumArt}
                    alt={song.title}
                    className="w-14 h-14 rounded-xl object-cover shrink-0 border border-white/15"
                  />

                  <div className="flex-1 min-w-0">
                    <h3 className="font-montserrat font-bold text-sm text-white truncate flex items-center gap-1.5">
                      <span>{song.title}</span>
                      {isActive && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-[#FF2E93] text-white font-mono font-bold">
                          ACTIVE
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-white/50 truncate">{song.singers}</p>
                    <p className="text-[11px] font-mono text-[#FBBF24] mt-0.5">
                      {song.lyrics.length} synced lyric lines • YT: {song.youtubeId}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {!isActive && (
                      <button
                        onClick={() => handleSetActive(song.id)}
                        title="Set Active on Home"
                        className="p-2 text-xs rounded-xl bg-white/10 hover:bg-[#FF2E93] text-white transition-colors"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </button>
                    )}

                    <button
                      onClick={() => handleEdit(song)}
                      title="Edit Song"
                      className="p-2 text-xs rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>

                    {song.id !== "alfaz" && (
                      <button
                        onClick={() => handleDelete(song.id)}
                        title="Delete Song"
                        className="p-2 text-xs rounded-xl bg-white/5 hover:bg-red-500/20 text-red-400 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Add / Edit Song Form */}
        <form
          onSubmit={handleCreateOrUpdate}
          className="p-6 sm:p-8 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-2xl space-y-6"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="text-xl font-montserrat font-bold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#FBBF24]" />
              <span>{editingSongId ? `Edit Song: ${title}` : "Add New Song"}</span>
            </h2>

            {editingSongId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs text-white/50 hover:text-white font-mono"
              >
                Cancel Edit
              </button>
            )}
          </div>

          {/* Grid inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-white/60 mb-1.5 uppercase">
                Song Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Tum Se Hi, Iktara, Kesariya"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-[#FF2E93] text-white text-sm outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-white/60 mb-1.5 uppercase">
                Subtitle / Version
              </label>
              <input
                type="text"
                placeholder="e.g. Acoustic Edition, Reprise"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-[#FF2E93] text-white text-sm outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-white/60 mb-1.5 uppercase">
                Singers / Artists
              </label>
              <input
                type="text"
                placeholder="e.g. Mohit Chauhan • Pritam"
                value={singers}
                onChange={(e) => setSingers(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-[#FF2E93] text-white text-sm outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-white/60 mb-1.5 uppercase">
                YouTube URL or Video ID *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. https://youtu.be/f_dtmr-cgwk or f_dtmr-cgwk"
                value={youtubeId}
                onChange={(e) => setYoutubeId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-[#FF2E93] text-white text-sm outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-white/60 mb-1.5 uppercase">
                Duration (seconds)
              </label>
              <input
                type="number"
                placeholder="210"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-[#FF2E93] text-white text-sm outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-white/60 mb-1.5 uppercase">
                Album Cover Image URL (optional)
              </label>
              <input
                type="url"
                placeholder="https://images.unsplash.com/..."
                value={albumArt}
                onChange={(e) => setAlbumArt(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-[#FF2E93] text-white text-sm outline-none transition-colors"
              />
            </div>
          </div>

          {/* Synchronized Lyrics Input */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-mono text-white/80 uppercase">
                Synchronized Hinglish Lyrics *
              </label>
              <span className="text-[11px] text-[#FBBF24] font-mono">
                Format: [mm:ss.s] Lyric line
              </span>
            </div>

            <p className="text-xs text-white/40 mb-2">
              Paste timestamped lyrics (e.g. <code>[00:04.2] Use koi tohfa dene ko jee chahta hai</code>) or standard plain lines (we will auto-space timestamps).
            </p>

            <textarea
              rows={9}
              required
              placeholder={`[00:04.2] Use koi tohfa dene ko jee chahta hai...\n[00:07.3] Magar uske laayak kuch kahan aata hai...\n[00:10.2] Woh maathe pe bindi...\n[00:13.6] Aankhon mein kajal nahi lagati...\n[00:37.0] Pata nahi chala, hum badal gaye...\n[00:41.5] Karein ab kya hum... ishq mein phisal gaye...`}
              value={rawLyricsText}
              onChange={(e) => setRawLyricsText(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-[#FF2E93] text-white font-mono text-xs leading-relaxed outline-none transition-colors"
            />
          </div>

          {/* Save & Submit Button */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#FF2E93] to-[#FBBF24] text-black font-montserrat font-bold text-sm shadow-xl shadow-pink-500/25 hover:scale-105 active:scale-95 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>{editingSongId ? "Save Song Changes" : "Save & Add Song"}</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

