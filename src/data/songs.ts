import { SongData, LyricItem } from "@/types";
import { HINGLISH_LYRICS, TRACK_INFO } from "./lyrics";

export const DEFAULT_SONG: SongData = {
  id: "alfaz",
  title: TRACK_INFO.title,
  subtitle: TRACK_INFO.subtitle,
  singers: TRACK_INFO.singers,
  duration: TRACK_INFO.duration,
  youtubeId: TRACK_INFO.youtubeId,
  albumArt: TRACK_INFO.albumArt,
  lyrics: HINGLISH_LYRICS,
};

export const INITIAL_SONGS: SongData[] = [DEFAULT_SONG];

// Storage keys for client-side persistence
export const SONGS_STORAGE_KEY = "alfaz_custom_songs_v1";
export const ACTIVE_SONG_KEY = "alfaz_active_song_id";

