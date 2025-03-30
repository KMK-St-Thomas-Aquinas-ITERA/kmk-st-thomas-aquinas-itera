// components/SpotifyPlayer.jsx
"use client";

import React from 'react';

const SpotifyPlayer = ({ 
  title = "Caecilia Choir", 
  subtitle = "KMK St. Thomas Aquinas ITERA",
  artistId = "1tUkmTNgsYiwQjtIXsLlCO",
  theme = "0"
}) => {
  return (
    <div className="overflow-hidden rounded-xl shadow-md transform transition-all duration-500 hover:shadow-xl border border-gray-100">
      <div className="bg-gradient-to-r from-[#fcedc6] to-[#795900] p-4 sm:p-5 flex items-center justify-between rounded-t-2xl">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#d9ba6d] flex items-center justify-center flex-shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 sm:h-7 sm:w-7 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-white/90">
              {subtitle}
            </p>
          </div>
        </div>
      </div>
      <div className="bg-white">
        <div className="relative w-full overflow-hidden shadow-inner rounded-b-xl">
          <div className="absolute inset-0 bg-gradient-to-t from-[#FFDF9E]/5 to-transparent pointer-events-none z-10 rounded-b-xl"></div>
          <iframe
            src={`https://open.spotify.com/embed/artist/${artistId}?utm_source=generator&theme=${theme}`}
            width="100%"
            height="152"
            frameBorder="0"
            allowFullScreen={false}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-b-xl"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default SpotifyPlayer;