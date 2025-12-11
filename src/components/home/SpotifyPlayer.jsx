"use client";

import React, { useState, memo } from "react";
import { PlayCircle } from "lucide-react";

const SpotifyPlayer = memo(
  ({
    title = "Caecilia Choir",
    subtitle = "KMK St. Thomas Aquinas ITERA",
    artistId = "1tUkmTNgsYiwQjtIXsLlCO",
    theme = "0",
  }) => {
    const [isActivated, setIsActivated] = useState(false);

    return (
      <div className="overflow-hidden rounded-xl shadow-md hover:shadow-xl border border-gray-100">
        <div className="flex flex-col">
          <div className="bg-gradient-to-r from-[#fcedc6] to-[#795900] p-5 sm:p-6 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#d9ba6d] flex items-center justify-center flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 sm:h-7 sm:w-7 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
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
                <p className="text-xs sm:text-sm text-white/90">{subtitle}</p>
              </div>
            </div>
          </div>

          <div className="bg-black -mt-0.5">
            {!isActivated ? (
              <div
                onClick={() => setIsActivated(true)}
                className="relative w-full h-[152px] rounded-xl overflow-hidden cursor-pointer group bg-gradient-to-r from-[#282828] to-[#1e1e1e] p-4 flex flex-col justify-between shadow-lg border border-gray-700 hover:border-green-500"
              >
                <div className="z-10">
                  <h3 className="font-bold text-white text-lg">{title}</h3>
                  <p className="text-gray-300 text-sm">{subtitle}</p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <PlayCircle
                    className="w-16 h-16 text-white/70 group-hover:text-white group-hover:scale-110 transition-all duration-300"
                    strokeWidth={1}
                  />
                </div>
                <div className="z-10 text-xs text-gray-400">
                  Klik untuk memuat pemutar lagu
                </div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl"></div>
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl shadow-lg border border-gray-700">
                <iframe
                  src={`https://open.spotify.com/embed/artist/${artistId}?utm_source=generator&theme=${theme}&view=list`}
                  width="100%"
                  height="180"
                  frameBorder="0"
                  allowFullScreen={false}
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  title={`Spotify Player - ${title}`}
                ></iframe>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
);

export default SpotifyPlayer;
