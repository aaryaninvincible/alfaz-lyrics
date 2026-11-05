export interface LyricItem {
  id: number;
  startTime: number;
  endTime: number;
  text: string;         // Pure Hinglish
  highlightWord?: string; // Key romantic word for kinetic typography accent
  vibe: "romantic" | "sufi" | "climax" | "acoustic" | "poetry";
  singer: string;
  tagline?: string;    // Romantic annotation note
}

export interface SongData {
  id: string;
  title: string;
  subtitle: string;
  singers: string;
  duration: number;
  youtubeId: string;
  albumArt: string;
  lyrics: LyricItem[];
}
