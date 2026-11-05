import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alfaaz - Acoustic | Romantic Lyric Visualizer Experience",
  description:
    "A modern, aesthetic, cinematic single-page website dedicated to a romantic song experience. Synchronized lyrics, drifting rose petals, and dreamy ambiance for Alfaaz by Hamza Malik x Zain Zohaib x Nayab Midha.",
  keywords: ["Alfaaz", "Hamza Malik", "Nayab Midha", "Zain Zohaib", "Romantic Lyrics", "Acoustic"],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-pink-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}

