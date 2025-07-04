// src/components/home/SpotifyPlayer.jsx

"use client";

import React, { useState } from 'react';
import { PlayCircle } from 'lucide-react';

const SpotifyPlayer = ({
  title = "Spotify Caecilia Choir",
  subtitle = "KMK St. Thomas Aquinas ITERA",
  artistId = "1tUkmTNgsYiwQjtIXsLlCO", // Pastikan ID Artis Spotify Anda benar
  theme = "0"
}) => {
  // State untuk melacak apakah pengguna sudah ingin memuat player
  const [isActivated, setIsActivated] = useState(false);

  // Jika belum diaktivasi, tampilkan facade/poster
  if (!isActivated) {
    return (
      <div 
        onClick={() => setIsActivated(true)}
        className="relative w-full h-[152px] rounded-xl overflow-hidden cursor-pointer group bg-gradient-to-r from-[#282828] to-[#1e1e1e] p-4 flex flex-col justify-between shadow-lg border border-gray-700 hover:border-green-500 transition-all"
      >
        <div className="z-10">
          <h3 className="font-bold text-white text-lg">{title}</h3>
          <p className="text-gray-300 text-sm">{subtitle}</p>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
            <PlayCircle className="w-16 h-16 text-white/70 group-hover:text-white group-hover:scale-110 transition-all duration-300" strokeWidth={1} />
        </div>
        <div className="z-10 text-xs text-gray-400">Klik untuk memuat pemutar lagu</div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl"></div>
      </div>
    );
  }

  // Setelah diaktivasi, tampilkan iframe Spotify yang asli
  return (
    <div className="overflow-hidden rounded-xl shadow-lg border border-gray-700">
      <iframe
        src={`https://open.spotify.com/embed/artist/${artistId}?utm_source=generator&theme=${theme}`}
        width="100%"
        height="152"
        frameBorder="0"
        allowFullScreen={false}
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy" // 'lazy' membantu browser memprioritaskan
        title={`Spotify Player - ${title}`}
      ></iframe>
    </div>
  );
};

export default SpotifyPlayer;