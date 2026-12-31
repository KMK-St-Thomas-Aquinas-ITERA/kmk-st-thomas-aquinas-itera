"use client";

import React, { useState, memo } from "react";
import { FaPlay, FaSpotify } from "react-icons/fa";

const SpotifyPlayer = memo(
  ({
    title = "Spotify Caecilia Choir",
    subtitle = "KMK St. Thomas Aquinas ITERA",
    artistId = "1tUkmTNgsYiwQjtIXsLlCO",
    theme = "0",
  }) => {
    const [isActivated, setIsActivated] = useState(false);

    if (isActivated) {
      return (
        <div className="overflow-hidden rounded-xl border border-[#261A00]/12 w-full bg-[#191414]">
          <iframe
            src={`https://open.spotify.com/embed/artist/${artistId}?utm_source=generator&theme=${theme}&view=list`}
            width="100%"
            height="152"
            frameBorder="0"
            allowFullScreen={false}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title={`Spotify Player - ${title}`}
            className="block"
          ></iframe>
        </div>
      );
    }

    return (
      <button
        type="button"
        onClick={() => setIsActivated(true)}
        className="w-full rounded-xl cursor-pointer group/player bg-[#191414] hover:bg-[#221c1c] px-4 py-3.5 flex items-center gap-3.5 border border-[#261A00]/15 transition-colors duration-150 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954] focus-visible:ring-offset-2"
        aria-label={`Putar ${title} di Spotify`}
      >
        <div className="w-10 h-10 rounded-full bg-[#1DB954] text-white flex items-center justify-center flex-shrink-0">
          <FaPlay className="ml-0.5 text-sm" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-medium text-white text-sm leading-snug truncate">
            {title}
          </h3>
          <p className="text-xs text-gray-400 truncate">
            {subtitle} · Klik untuk memutar
          </p>
        </div>
        <FaSpotify
          className="text-2xl text-[#1DB954] flex-shrink-0 opacity-90"
          aria-hidden="true"
        />
      </button>
    );
  }
);

SpotifyPlayer.displayName = "SpotifyPlayer";

export default SpotifyPlayer;
