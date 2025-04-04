// src\components\home\SpotifyPlayer.jsx
"use client";

import React, { useState, useEffect, useRef, memo } from 'react';

// Memoisasi komponen untuk mencegah re-render yang tidak perlu
const SpotifyPlayer = memo(({ 
  title = "Caecilia Choir", 
  subtitle = "KMK St. Thomas Aquinas ITERA",
  artistId = "1tUkmTNgsYiwQjtIXsLlCO",
  theme = "0"
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const iframeRef = useRef(null);
  const timerRef = useRef(null);
  const loadCheckIntervalRef = useRef(null);
  
  // Batalkan semua timer dan event listener
  const cleanupResources = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (loadCheckIntervalRef.current) clearInterval(loadCheckIntervalRef.current);
    window.removeEventListener('message', handleMessage);
  };
  
  // Fungsi untuk mengecek apakah iframe telah dimuat
  const checkIframeLoaded = () => {
    if (iframeRef.current) {
      try {
        // Coba akses contentDocument untuk mengecek apakah iframe sudah dimuat
        const iframeDoc = iframeRef.current.contentDocument;
        
        // Jika tidak error sampai sini, iframe sudah dimuat
        setIsLoading(false);
        cleanupResources();
      } catch (e) {
        // Error ini normal jika iframe belum dimuat atau karena CORS
      }
    }
  };

  // Event listener untuk pesan dari iframe
  const handleMessage = (event) => {
    // Spotify iframe mengirim pesan ketika siap
    if (event.origin === "https://open.spotify.com" && 
        event.data && 
        typeof event.data === 'object' && 
        event.data.type === 'ready') {
      setIsLoading(false);
      cleanupResources();
    }
  };

  // Implementasi load monitoring yang dioptimasi
  useEffect(() => {
    // Safety timeout - setelah 5 detik, sembunyikan loading skeleton meskipun iframe belum siap
    timerRef.current = setTimeout(() => {
      setIsLoading(false);
      cleanupResources();
    }, 5000);

    // Add event listener untuk pesan dari iframe
    window.addEventListener('message', handleMessage);

    // Tambahkan interval untuk mengecek status iframe secara berkala
    // Gunakan interval yang lebih panjang (800ms) untuk mengurangi beban CPU
    loadCheckIntervalRef.current = setInterval(checkIframeLoaded, 800);
    
    // Cleanup saat komponen unmount
    return cleanupResources;
  }, []);

  // Handler untuk event onLoad iframe
  const handleIframeLoad = () => {
    setIsLoading(false);
    cleanupResources();
  };

  return (
    <div className="overflow-hidden rounded-xl shadow-md transform transition-all duration-500 hover:shadow-xl border border-gray-100">
      {/* Container untuk menghilangkan gap - menggunakan flex column */}
      <div className="flex flex-col">
        {/* Header Area - menghapus rounded-t-2xl karena sekarang menyatu dengan player */}
        <div className="bg-gradient-to-r from-[#fcedc6] to-[#795900] p-4 sm:p-5 flex items-center justify-between">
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
              <p className="text-xs sm:text-sm text-white/90">
                {subtitle}
              </p>
            </div>
          </div>
        </div>
        
        {/* Player Area - menghapus rounded-b-xl dari container dan menggunakan -mt-1 untuk menghilangkan gap */}
        <div className="bg-black -mt-0.5">
          <div className="relative w-full overflow-hidden shadow-inner">
            {/* Placeholder skeleton saat iframe sedang dimuat */}
            {isLoading && (
              <div className="absolute inset-0 animate-pulse bg-gray-800 flex items-center justify-center">
                <div className="text-gray-300 text-sm">Memuat pemutar Spotify...</div>
              </div>
            )}
            
            {/* Iframe Spotify Player - preconnect untuk optimasi loading */}
            <>
              {/* Preconnect untuk domain spotify - optimasi performa */}
              <link rel="preconnect" href="https://open.spotify.com" />
              <link rel="dns-prefetch" href="https://open.spotify.com" />
              
              <iframe
                ref={iframeRef}
                src={`https://open.spotify.com/embed/artist/${artistId}?utm_source=generator&theme=${theme}`}
                width="100%"
                height="152"
                frameBorder="0"
                allowFullScreen={false}
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="eager"
                className="rounded-b-xl"
                onLoad={handleIframeLoad}
                title={`Spotify Player - ${title}`}
                importance="high" // Prioritas loading tinggi
              ></iframe>
            </>
          </div>
        </div>
      </div>
    </div>
  );
});

// Tambahkan displayName untuk memudahkan debugging
SpotifyPlayer.displayName = 'SpotifyPlayer';

export default SpotifyPlayer;