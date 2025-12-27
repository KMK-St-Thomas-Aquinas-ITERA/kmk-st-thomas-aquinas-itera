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
        <div className="overflow-hidden rounded-xl shadow-md border border-gray-200 animate-in fade-in zoom-in duration-500 w-full mb-6 sm:mb-8 bg-white">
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
      <div
        onClick={() => setIsActivated(true)}
        className="relative w-full h-[152px] rounded-xl overflow-hidden cursor-pointer group/player bg-[#191414] p-4 flex flex-col items-center justify-center shadow-md border border-gray-800 hover:shadow-xl hover:scale-[1.01] transition-all duration-300 mb-6 sm:mb-8"
      >
        {/* Spotify effect */}
        <div className="absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 bg-[#1DB954] rounded-full opacity-10 blur-2xl group-hover/player:opacity-20 transition-opacity"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 -ml-6 -mb-6 bg-[#1DB954] rounded-full opacity-10 blur-2xl group-hover/player:opacity-20 transition-opacity"></div>
        
        <FaSpotify className="absolute -bottom-4 -right-4 text-7xl text-[#1DB954] opacity-10 transform rotate-12 transition-transform group-hover/player:opacity-20" />

        <div className="z-10 flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full bg-[#1DB954] text-white flex items-center justify-center shadow-lg group-hover/player:scale-110 transition-transform duration-300">
            <FaPlay className="ml-1 text-lg" />
          </div>
          <div className="text-center">
             <h3 className="font-bold text-white text-sm">{title}</h3>
             <h4 className="font-bold text-white text-xs">{subtitle}</h4>
             <p className="text-[10px] text-gray-400 font-medium">Klik untuk memutar playlist</p>
          </div>
        </div>
      </div>
    );
  }
);

export default SpotifyPlayer;
