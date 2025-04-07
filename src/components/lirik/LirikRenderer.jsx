// src\app\lagu-misa\components\LirikRenderer.jsx
import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Copy, Eye, Music } from 'lucide-react';

// Fungsi bantuan untuk memproses format lirik dengan benar
const processLirik = (lirik) => {
  if (!lirik) return [];
  
  // Cek berbagai format pemisah bait yang mungkin
  let processedLirik = lirik;
  
  // 1. Jika ada literal \n\n, ganti dengan baris kosong yang sebenarnya
  if (processedLirik.includes('\\n\\n')) {
    processedLirik = processedLirik.replace(/\\n\\n/g, "\n\n");
  }
  
  // 2. Jika ada literal \n yang mewakili baris baru
  if (processedLirik.includes('\\n')) {
    processedLirik = processedLirik.replace(/\\n/g, "\n");
  }
  
  // Identifikasi pola yang sering muncul pada lirik lagu (bait biasanya memiliki 4-6 baris)
  // Jika tidak ada pemisah bait yang jelas, coba deteksi pola
  if (!processedLirik.includes("\n\n")) {
    const lines = processedLirik.split("\n");
    
    // Ini adalah heuristik sederhana: jika lirik panjang (>8 baris), dan tidak ada
    // pemisah bait, coba buat bait dengan 4 baris per bait
    if (lines.length > 8) {
      const newLirik = [];
      for (let i = 0; i < lines.length; i += 4) {
        const bait = lines.slice(i, i + 4).join("\n");
        newLirik.push(bait);
      }
      processedLirik = newLirik.join("\n\n");
    }
  }
  
  // Split string berdasarkan baris kosong (satu atau lebih newline berturut-turut)
  return processedLirik.split(/\n\n+/).filter(bait => bait.trim() !== '');
};

const LirikRenderer = ({ lirik, initialFontSize = 16 }) => {
  const [fontSize, setFontSize] = useState(initialFontSize);
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState('verse'); // 'verse' atau 'plain'
  const [isMobile, setIsMobile] = useState(false);
  const [isClient, setIsClient] = useState(false);
  
  // Deteksi apakah tampilan mobile atau desktop
  useEffect(() => {
    setIsClient(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    
    // Initial check
    checkMobile();
    
    // Tambahkan event listener untuk resize
    window.addEventListener('resize', checkMobile);
    
    // Cleanup
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Fungsi untuk menangani perubahan ukuran font
  const handleFontSizeChange = (increment) => {
    setFontSize(prevSize => {
      const newSize = prevSize + increment;
      return Math.min(Math.max(newSize, 14), 24); // Min 14, max 24
    });
  };
  
  // Fungsi untuk menyalin lirik
  const handleCopyLirik = () => {
    navigator.clipboard.writeText(lirik)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(err => console.error("Gagal menyalin lirik: ", err));
  };
  
  // Memisahkan lirik menjadi bait-bait
  const verses = processLirik(lirik);
  
  // Untuk debug: log format lirik yang dideteksi di konsol
  useEffect(() => {
    if (isClient && lirik) {
      console.log("Format lirik terdeteksi:", verses.length, "bait");
    }
  }, [lirik, isClient]);
  
  return (
    <div className="lirik-renderer">
      {/* Control toolbar - dengan scroll horizontal di mobile */}
      <div className="overflow-x-auto hide-scrollbar pb-2 mb-4 print:hidden">
        <div className="flex items-center justify-between min-w-[320px]">
          <div className="flex items-center">
            <button 
              className={`flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm rounded-lg mr-2 transition-colors whitespace-nowrap ${viewMode === 'verse' ? 'bg-red-800 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              onClick={() => setViewMode('verse')}
            >
              <Music size={12} className="sm:w-3.5 sm:h-3.5" />
              <span>Bait</span>
            </button>
            <button 
              className={`flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm rounded-lg transition-colors whitespace-nowrap ${viewMode === 'plain' ? 'bg-red-800 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              onClick={() => setViewMode('plain')}
            >
              <Eye size={12} className="sm:w-3.5 sm:h-3.5" />
              <span>Plain</span>
            </button>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
              <button 
                onClick={() => handleFontSizeChange(-1)}
                className="text-gray-500 hover:text-red-800 p-1 sm:p-2 disabled:opacity-50"
                disabled={fontSize <= 14}
                aria-label="Kecilkan teks"
              >
                <ChevronDown size={16} className="sm:w-4.5 sm:h-4.5" />
              </button>
              <span className="px-1 sm:px-2 text-xs sm:text-sm text-gray-700 whitespace-nowrap">{fontSize}px</span>
              <button 
                onClick={() => handleFontSizeChange(1)}
                className="text-gray-500 hover:text-red-800 p-1 sm:p-2 disabled:opacity-50"
                disabled={fontSize >= 24}
                aria-label="Besarkan teks"
              >
                <ChevronUp size={16} className="sm:w-4.5 sm:h-4.5" />
              </button>
            </div>
            
            <button 
              onClick={handleCopyLirik}
              className="flex items-center gap-1 text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors whitespace-nowrap"
            >
              <Copy size={12} className="sm:w-3.5 sm:h-3.5" />
              <span>{copied ? 'Tersalin!' : 'Salin'}</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Lirik content */}
      {viewMode === 'verse' ? (
        <div className="relative pl-6 sm:pl-8 pr-2">
          <div className="w-1 absolute left-0 top-0 bottom-0 bg-gradient-to-b from-yellow-600 to-red-800 rounded-full"></div>
          
          <div className="space-y-6 sm:space-y-8" style={{ fontSize: `${fontSize}px` }}>
            {verses.length > 0 ? (
              verses.map((verse, idx) => (
                <div key={idx} className="verse relative">
                  <div className="absolute -left-6 sm:-left-8 top-1 w-4 h-4 sm:w-5 sm:h-5 bg-gradient-to-br from-yellow-600 to-red-800 opacity-90 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {idx + 1}
                  </div>
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {verse}
                  </p>
                </div>
              ))
            ) : (
              // Jika tidak ada bait yang terdeteksi, tampilkan lirik asli
              <div className="verse relative">
                <div className="absolute -left-6 sm:-left-8 top-1 w-4 h-4 sm:w-5 sm:h-5 bg-gradient-to-br from-yellow-600 to-red-800 opacity-90 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  1
                </div>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {lirik}
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white p-4 sm:p-6 rounded-lg border border-gray-100" style={{ fontSize: `${fontSize}px` }}>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {lirik}
          </p>
        </div>
      )}
    </div>
  );
};

export default LirikRenderer;